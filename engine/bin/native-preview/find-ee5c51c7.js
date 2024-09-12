System.register(['./index-86ba1af4.js'], (function (exports) {
    'use strict';
    var legacyCC, warnID;
    return {
        setters: [function (module) {
            legacyCC = module.l;
            warnID = module.d;
        }],
        execute: (function () {

            exports('f', find);

            function find(path, referenceNode) {
              if (!referenceNode) {
                const scene = legacyCC.director.getScene();
                if (!scene) {
                  {
                    warnID(5601);
                  }
                  return null;
                } else if (!scene.isValid) {
                  warnID(5602);
                  return null;
                }
                referenceNode = scene;
              } else if (!referenceNode.isValid) {
                warnID(5603);
                return null;
              }
              return referenceNode.getChildByPath(path);
            }
            legacyCC.find = find;

        })
    };
}));
