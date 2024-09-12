System.register(['./index-d1244b46.js', './mesh-renderer-fbce97f1.js', './mesh.jsb-183538e9.js', './index-86ba1af4.js', './skeleton.jsb-65de2033.js', './deprecated-3e62fbae.js', './find-ee5c51c7.js', './create-mesh.jsb-7142f9ce.js', './index.jsb-45861079.js', './device-fe365cc2.js', './pipeline-sub-state.jsb-fb23e4a9.js', './buffer-99090897.js', './util-7f9468ed.js', './capsule-1a3a6b83.js', './murmurhash2_gc-2108d723.js', './component-6aed765a.js', './asset.jsb-5461d6c6.js', './decorators-f6d53f40.js', './builtin-res-mgr.jsb-fc207de0.js', './touch-86a7b81c.js', './node-event-abbdd0d6.js', './define-92868f6c.js', './asset-enum-97e43733.js', './depend-util-c41aa799.js', './deprecated-361e609f.js', './renderer-af4f5af7.js', './rendering-sub-mesh.jsb-ccc3d321.js', './render-texture.jsb-4d988c67.js', './scene-asset.jsb-f7aafbdf.js', './camera-component-fcaefec6.js', './model-renderer-4f079f89.js'], (function (exports) {
    'use strict';
    var MeshRenderer, Mesh, Mat4;
    return {
        setters: [function (module) {
            exports({ DirectionalLight: module.D, DirectionalLightComponent: module.D, LOD: module.b, LODGroup: module.c, Light: module.L, LightComponent: module.L, PointLight: module.P, RangedDirectionalLight: module.R, ReflectionProbe: module.d, ReflectionProbeManager: module.e, SphereLight: module.S, SphereLightComponent: module.S, SpotLight: module.a, SpotLightComponent: module.a, utils: module.u });
        }, function (module) {
            MeshRenderer = module.M;
            exports({ MeshRenderer: module.M, ModelComponent: module.M, ReflectionProbeType: module.R });
        }, function (module) {
            Mesh = module.M;
            exports('Mesh', module.M);
        }, function (module) {
            Mat4 = module.s;
        }, function (module) {
            exports('Skeleton', module.S);
        }, function (module) {
            exports({ BatchedSkinningModelComponent: module.a, SkinnedMeshBatchRenderer: module.a, SkinnedMeshRenderer: module.S, SkinnedMeshUnit: module.b, SkinningModelComponent: module.S, SkinningModelUnit: module.b });
        }, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}],
        execute: (function () {

            function checkMaterialisSame(comp1, comp2) {
              const matNum = comp1.sharedMaterials.length;
              if (matNum !== comp2.sharedMaterials.length) {
                return false;
              }
              for (let i = 0; i < matNum; i++) {
                if (comp1.getRenderMaterial(i) !== comp2.getRenderMaterial(i)) {
                  return false;
                }
              }
              return true;
            }
            class BatchingUtility {
              static batchStaticModel(staticModelRoot, batchedRoot) {
                const models = staticModelRoot.getComponentsInChildren(MeshRenderer);
                if (models.length < 2) {
                  console.error('the number of static models to batch is less than 2,it needn\'t batch.');
                  return false;
                }
                for (let i = 1; i < models.length; i++) {
                  if (!models[0].mesh.validateMergingMesh(models[i].mesh)) {
                    console.error(`the meshes of ${models[0].node.name} and ${models[i].node.name} can't be merged`);
                    return false;
                  }
                  if (!checkMaterialisSame(models[0], models[i])) {
                    console.error(`the materials of ${models[0].node.name} and ${models[i].node.name} can't be merged`);
                    return false;
                  }
                }
                const batchedMesh = new Mesh();
                const worldMat = new Mat4();
                const rootWorldMatInv = new Mat4();
                staticModelRoot.getWorldMatrix(rootWorldMatInv);
                Mat4.invert(rootWorldMatInv, rootWorldMatInv);
                for (let i = 0; i < models.length; i++) {
                  const comp = models[i];
                  comp.node.getWorldMatrix(worldMat);
                  Mat4.multiply(worldMat, rootWorldMatInv, worldMat);
                  batchedMesh.merge(models[i].mesh, worldMat);
                  comp.enabled = false;
                }
                const batchedModel = batchedRoot.addComponent(MeshRenderer);
                batchedModel.mesh = batchedMesh;
                batchedModel.sharedMaterials = models[0].sharedMaterials;
                return true;
              }
              static unbatchStaticModel(staticModelRoot, batchedRoot) {
                const models = staticModelRoot.getComponentsInChildren(MeshRenderer);
                for (let i = 0; i < models.length; i++) {
                  const comp = models[i];
                  comp.enabled = true;
                }
                const batchedModel = batchedRoot.getComponent(MeshRenderer);
                if (batchedModel) {
                  if (batchedModel.mesh) {
                    batchedModel.mesh.destroyRenderingMesh();
                  }
                  batchedModel.destroy();
                }
                return true;
              }
            } exports('BatchingUtility', BatchingUtility);

        })
    };
}));
