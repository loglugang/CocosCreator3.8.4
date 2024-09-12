System.register(['./index-86ba1af4.js', './decorators-f6d53f40.js', './asset.jsb-5461d6c6.js'], (function (exports) {
    'use strict';
    var legacyCC, patch_cc_SceneAsset;
    return {
        setters: [function (module) {
            legacyCC = module.l;
        }, function (module) {
            patch_cc_SceneAsset = module.u;
        }, function () {}],
        execute: (function () {

            const SceneAsset = exports('S', jsb.SceneAsset);
            legacyCC.SceneAsset = SceneAsset;
            const sceneAssetProto = SceneAsset.prototype;
            Object.defineProperty(sceneAssetProto, 'scene', {
              enumerable: true,
              configurable: true,
              get() {
                if (!this._scene) {
                  this._scene = this.getScene();
                }
                return this._scene;
              },
              set(v) {
                this._scene = v;
                this.setScene(v);
              }
            });
            sceneAssetProto._ctor = function () {
              jsb.Asset.prototype._ctor.apply(this, arguments);
              this._scene = null;
            };
            patch_cc_SceneAsset({
              SceneAsset
            });

        })
    };
}));
