# CocosCreator3.8.4
补充：小游戏热更问题
    修改文件：engine\platforms\minigame\common\engine\AssetManager.js
    a) 将downloadBundle方法中的
            const version = options.version || cc.assetManager.downloader.bundleVers[bundleName];
            const suffix = version ? `${version}.` : '';
        改成
            const version = cc.assetManager.downloader.bundleVers[bundleName];
            const suffix = version ? `${version}.` : '';
            const configVerA = options.version ? `${options.version}.` : suffix;   
    b) 将 const config = `${url}/config.${suffix}json`; 改成 const config = `${url}/config.${configVerA}json`; 
    
1.输入时字符不能超过限定长度
    修改文件：engine\platforms\minigame\common\engine\Editbox.js
    _registerKeyboardEvent () {
        ...

        cbs.onKeyboardInput = function (res) {
            //#region [自定义]，添加如下代码，输入内容超出限定长度后截断
            if(res.value.length>delegate.maxLength){
                res.value = res.value.substr(0,delegate.maxLength);
            }
            //#endregion

            if (delegate._string !== res.value) {
                delegate._editBoxTextChanged(res.value);
            }
        };

        ...
    }

    _showKeyboard () {
        const delegate = this._delegate;
        const multiline = (delegate.inputMode === EditBoxComp.InputMode.ANY);
        __globalAdapter.showKeyboard({
            defaultValue: delegate.string,
            maxLength: MAX_VALUE, //delegate.maxLength < 0 ? MAX_VALUE : delegate.maxLength, maxLength强行赋值为MAX_VALUE
            multiple: multiline,
            confirmHold: false,
            confirmType: getKeyboardReturnType(delegate.returnType),
            success (res) {

            },
            fail (res) {
                cc.warn(res.errMsg);
            },
        });
    },

2.底层渲染报错的保护
    修改文件：engine\cocos\2d\components\graphics.ts
    protected _render(render: IBatcher): void {
        //#region [自定义]，保护渲染报错
        if (!this.getMaterialInstance(0)) {
            return;
        }
        //endregion

        if (this._isNeedUploadData) {
            if (this.impl) {
                const renderDataList = this.impl.getRenderDataList();
                const len = this.model!.subModels.length;
                if (renderDataList.length > len) {
                    for (let i = len; i < renderDataList.length; i++) {
                        this.activeSubModel(i);
                    }
                }
            }
            this._uploadData();
        }

        render.commitModel(this, this.model, this.getMaterialInstance(0));
    }

3.指定文件下载目录，从默认temp到user_path
    修改文件：engine\platforms\minigame\common\engine\AssetManager.js
    function handleZip (url, options, onComplete) {
        const cachedUnzip = cacheManager.cachedFiles.get(url);
        if (cachedUnzip) {
            cacheManager.updateLastTime(url);
            onComplete && onComplete(null, cachedUnzip.url);
        } else if (REGEX.test(url)) {
            //[自定义]，第二个参数指定文件下载到哪个目录，null下载到temp目录
            downloadFile(url, options.downloadPath, options.header, options.onFileProgress, (err, downloadedZipPath) => {
                if (err) {
                    onComplete && onComplete(err);
                    return;
                }
                cacheManager.unzipAndCacheBundle(url, downloadedZipPath, options.__cacheBundleRoot__, onComplete);
            });
        } else {
            cacheManager.unzipAndCacheBundle(url, url, options.__cacheBundleRoot__, onComplete);
        }
    }

4.修复创建目录一直报目录已存在的警告
    修改文件：engine\platforms\minigame\common\engine\cache-manager.js
    makeBundleFolder (bundleName) {
        //[自定义]，创建目录前判断一下目录是否已经存在
        exists(`${this.cacheDir}/${bundleName}`,(isExists)=>{
            if(!isExists){
                makeDirSync(`${this.cacheDir}/${bundleName}`, true);
            }
        });
    },

    PS:需要引入exists
    const {
        getUserDataPath, readJsonSync, makeDirSync,
        writeFileSync, copyFile, downloadFile, deleteFile,
        rmdirSync, unzip, isOutOfStorage,exists,//增加exists
    } = window.fsUtils;

5.删除解压后的zip包
    修改文件：engine\platforms\minigame\common\engine\cache-manager.js
    unzipAndCacheBundle (id, zipFilePath, cacheBundleRoot, onComplete) {
        const time = Date.now().toString();
        const targetPath = `${this.cacheDir}/${cacheBundleRoot}/${time}${suffix++}`;
        const self = this;
        makeDirSync(targetPath, true);
        unzip(zipFilePath, targetPath, (err) => {
            if (err) {
                rmdirSync(targetPath, true);
                if (isOutOfStorage(err.message)) {
                    self.outOfStorage = true;
                    self.autoClear && self.clearLRU();
                }
                onComplete && onComplete(err);
                return;
            }
            self.cachedFiles.add(id, { bundle: cacheBundleRoot, url: targetPath, lastTime: time });
            self.writeCacheFile();
            onComplete && onComplete(null, targetPath);

            //[自定义]，文件解压后，将zip包删除
            exists(zipFilePath, (res) => {
                if (res) {
                    deleteFile(zipFilePath);
                }
            })
        });
    },

6.解决Sprite显示和contentSize不一致问题
    修改文件：engine\cocos\2d\framework\ui-renderer-manager.ts
    public updateAllDirtyRenderers(): void {
        const dirtyRenderers = this._dirtyRenderers;
        for (let i = 0; i < this._dirtyRenderers.length; i++) {
            if (DEBUG) {
                assert(dirtyRenderers[i]._internalId !== -1);
            }
            dirtyRenderers[i].updateRenderer();
            dirtyRenderers[i]._dirtyVersion = -1; //[自定义] 每次渲染完后，重置 _dirtyVersion ，如果再次触发了mark ，也能再次加入队列继续渲染
        }
        this._dirtyRenderers.length = 0;
        this._dirtyVersion++;
    }
//
engine\platform\runtime\common\engine\fs-utils.js 影响adapter\runtime下的文件
//各平台的文件系统在对应模块下
engine\platform\minigame\platforms\wechat\wrapper\fs-utils.js 影响adapter\minigame\wechat下的文件
engine\platform\minigame\platforms\alipay\wrapper\fs-utils.js
engine\platform\minigame\platforms\bytedance\wrapper\fs-utils.js
engine\platform\minigame\platforms\baidu\wrapper\fs-utils.js
engine\platform\minigame\platforms\taobao\wrapper\fs-utils.js
engine\platform\minigame\platforms\taobao-mini-game\wrapper\fs-utils.js
engine\platform\minigame\platforms\xiaomi\wrapper\fs-utils.js