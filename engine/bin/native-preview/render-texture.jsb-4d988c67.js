System.register(['./index-86ba1af4.js', './asset-enum-97e43733.js', './asset.jsb-5461d6c6.js', './decorators-f6d53f40.js'], (function (exports) {
    'use strict';
    var legacyCC, Filter, PixelFormat, WrapMode, patch_cc_RenderTexture;
    return {
        setters: [function (module) {
            legacyCC = module.l;
        }, function (module) {
            Filter = module.F;
            PixelFormat = module.P;
            WrapMode = module.W;
        }, function () {}, function (module) {
            patch_cc_RenderTexture = module.v;
        }],
        execute: (function () {

            const renderTextureProto = jsb.RenderTexture.prototype;
            const textureBaseProto = jsb.TextureBase.prototype;
            renderTextureProto.createNode = null;
            const RenderTexture = exports('R', jsb.RenderTexture);
            RenderTexture.Filter = Filter;
            RenderTexture.PixelFormat = PixelFormat;
            RenderTexture.WrapMode = WrapMode;
            renderTextureProto._serialize = function (ctxForExporting) {
              return {};
            };
            renderTextureProto._deserialize = function (serializedData, handle) {
              const data = serializedData;
              this._width = data.w;
              this._height = data.h;
              this._name = data.n;
              textureBaseProto._deserialize.call(this, data.base, handle);
            };
            const oldReadPixels = renderTextureProto.readPixels;
            renderTextureProto.readPixels = function readPixels(x, y, width, height, buffer) {
              x = x || 0;
              y = y || 0;
              width = width || this.width;
              height = height || this.height;
              let tmpBuffer = oldReadPixels.call(this, x, y, width, height);
              if (tmpBuffer.length == 0) {
                return null;
              }
              buffer = tmpBuffer;
              return buffer;
            };
            legacyCC.RenderTexture = jsb.RenderTexture;
            patch_cc_RenderTexture({
              RenderTexture
            });

        })
    };
}));
