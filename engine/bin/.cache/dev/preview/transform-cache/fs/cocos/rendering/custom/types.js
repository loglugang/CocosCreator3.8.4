System.register("q-bundled:///fs/cocos/rendering/custom/types.js", ["../../gfx/index.js", "./serialization.js", "../../core/memop/index.js"], function (_export, _context) {
  "use strict";

  var ResolveMode, ShaderStageFlagBit, Type, UniformBlock, saveUniformBlock, loadUniformBlock, RecyclePool, UpdateFrequency, ParameterType, ResourceResidency, QueueHint, ResourceDimension, ResourceFlags, TaskType, SceneFlags, LightingMode, AttachmentType, AccessType, ClearValueType, LightInfo, DescriptorTypeOrder, Descriptor, DescriptorBlock, DescriptorBlockFlattened, DescriptorBlockIndex, ResolveFlags, ResolvePair, CopyPair, UploadPair, MovePair, PipelineStatistics, RenderCommonObjectPool;
  function _createForOfIteratorHelperLoose(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (it) return (it = it.call(o)).next.bind(it); if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; return function () { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
  function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; } /*
                                                                                                                                                                                       Copyright (c) 2021-2024 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                      
                                                                                                                                                                                       https://www.cocos.com
                                                                                                                                                                                      
                                                                                                                                                                                       Permission is hereby granted, free of charge, to any person obtaining a copy
                                                                                                                                                                                       of this software and associated documentation files (the "Software"), to deal
                                                                                                                                                                                       in the Software without restriction, including without limitation the rights to
                                                                                                                                                                                       use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
                                                                                                                                                                                       of the Software, and to permit persons to whom the Software is furnished to do so,
                                                                                                                                                                                       subject to the following conditions:
                                                                                                                                                                                      
                                                                                                                                                                                       The above copyright notice and this permission notice shall be included in
                                                                                                                                                                                       all copies or substantial portions of the Software.
                                                                                                                                                                                      
                                                                                                                                                                                       THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
                                                                                                                                                                                       IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
                                                                                                                                                                                       FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
                                                                                                                                                                                       AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
                                                                                                                                                                                       LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
                                                                                                                                                                                       OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
                                                                                                                                                                                       THE SOFTWARE.
                                                                                                                                                                                      */ /**
                                                                                                                                                                                          * ========================= !DO NOT CHANGE THE FOLLOWING SECTION MANUALLY! =========================
                                                                                                                                                                                          * The following section is auto-generated.
                                                                                                                                                                                          * ========================= !DO NOT CHANGE THE FOLLOWING SECTION MANUALLY! =========================
                                                                                                                                                                                          */ /* eslint-disable max-len */
  function createPool(Constructor) {
    return new RecyclePool(function () {
      return new Constructor();
    }, 16);
  }
  function saveLightInfo(a, v) {
    // skip, v.light: Light
    // skip, v.probe: ReflectionProbe
    a.n(v.level);
    a.b(v.culledByLight);
  }
  function loadLightInfo(a, v) {
    // skip, v.light: Light
    // skip, v.probe: ReflectionProbe
    v.level = a.n();
    v.culledByLight = a.b();
  }
  function saveDescriptor(a, v) {
    a.n(v.type);
    a.n(v.count);
  }
  function loadDescriptor(a, v) {
    v.type = a.n();
    v.count = a.n();
  }
  function saveDescriptorBlock(a, v) {
    a.n(v.descriptors.size); // Map<string, Descriptor>
    for (var _iterator = _createForOfIteratorHelperLoose(v.descriptors), _step; !(_step = _iterator()).done;) {
      var _step$value = _step.value,
        k1 = _step$value[0],
        v1 = _step$value[1];
      a.s(k1);
      saveDescriptor(a, v1);
    }
    a.n(v.uniformBlocks.size); // Map<string, UniformBlock>
    for (var _iterator2 = _createForOfIteratorHelperLoose(v.uniformBlocks), _step2; !(_step2 = _iterator2()).done;) {
      var _step2$value = _step2.value,
        _k = _step2$value[0],
        _v = _step2$value[1];
      a.s(_k);
      saveUniformBlock(a, _v);
    }
    a.n(v.capacity);
    a.n(v.count);
  }
  function loadDescriptorBlock(a, v) {
    var sz = 0;
    sz = a.n(); // Map<string, Descriptor>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var k1 = a.s();
      var v1 = new Descriptor();
      loadDescriptor(a, v1);
      v.descriptors.set(k1, v1);
    }
    sz = a.n(); // Map<string, UniformBlock>
    for (var _i = 0; _i !== sz; ++_i) {
      var _k2 = a.s();
      var _v2 = new UniformBlock();
      loadUniformBlock(a, _v2);
      v.uniformBlocks.set(_k2, _v2);
    }
    v.capacity = a.n();
    v.count = a.n();
  }
  function saveDescriptorBlockFlattened(a, v) {
    a.n(v.descriptorNames.length); // string[]
    for (var _iterator3 = _createForOfIteratorHelperLoose(v.descriptorNames), _step3; !(_step3 = _iterator3()).done;) {
      var v1 = _step3.value;
      a.s(v1);
    }
    a.n(v.uniformBlockNames.length); // string[]
    for (var _iterator4 = _createForOfIteratorHelperLoose(v.uniformBlockNames), _step4; !(_step4 = _iterator4()).done;) {
      var _v3 = _step4.value;
      a.s(_v3);
    }
    a.n(v.descriptors.length); // Descriptor[]
    for (var _iterator5 = _createForOfIteratorHelperLoose(v.descriptors), _step5; !(_step5 = _iterator5()).done;) {
      var _v4 = _step5.value;
      saveDescriptor(a, _v4);
    }
    a.n(v.uniformBlocks.length); // UniformBlock[]
    for (var _iterator6 = _createForOfIteratorHelperLoose(v.uniformBlocks), _step6; !(_step6 = _iterator6()).done;) {
      var _v5 = _step6.value;
      saveUniformBlock(a, _v5);
    }
    a.n(v.capacity);
    a.n(v.count);
  }
  function loadDescriptorBlockFlattened(a, v) {
    var sz = 0;
    sz = a.n(); // string[]
    v.descriptorNames.length = sz;
    for (var i1 = 0; i1 !== sz; ++i1) {
      v.descriptorNames[i1] = a.s();
    }
    sz = a.n(); // string[]
    v.uniformBlockNames.length = sz;
    for (var _i2 = 0; _i2 !== sz; ++_i2) {
      v.uniformBlockNames[_i2] = a.s();
    }
    sz = a.n(); // Descriptor[]
    v.descriptors.length = sz;
    for (var _i3 = 0; _i3 !== sz; ++_i3) {
      var v1 = new Descriptor();
      loadDescriptor(a, v1);
      v.descriptors[_i3] = v1;
    }
    sz = a.n(); // UniformBlock[]
    v.uniformBlocks.length = sz;
    for (var _i4 = 0; _i4 !== sz; ++_i4) {
      var _v6 = new UniformBlock();
      loadUniformBlock(a, _v6);
      v.uniformBlocks[_i4] = _v6;
    }
    v.capacity = a.n();
    v.count = a.n();
  }
  function saveDescriptorBlockIndex(a, v) {
    a.n(v.updateFrequency);
    a.n(v.parameterType);
    a.n(v.descriptorType);
    a.n(v.visibility);
  }
  function loadDescriptorBlockIndex(a, v) {
    v.updateFrequency = a.n();
    v.parameterType = a.n();
    v.descriptorType = a.n();
    v.visibility = a.n();
  }
  function saveResolvePair(a, v) {
    a.s(v.source);
    a.s(v.target);
    a.n(v.resolveFlags);
    a.n(v.mode);
    a.n(v.mode1);
  }
  function loadResolvePair(a, v) {
    v.source = a.s();
    v.target = a.s();
    v.resolveFlags = a.n();
    v.mode = a.n();
    v.mode1 = a.n();
  }
  function saveCopyPair(a, v) {
    a.s(v.source);
    a.s(v.target);
    a.n(v.mipLevels);
    a.n(v.numSlices);
    a.n(v.sourceMostDetailedMip);
    a.n(v.sourceFirstSlice);
    a.n(v.sourcePlaneSlice);
    a.n(v.targetMostDetailedMip);
    a.n(v.targetFirstSlice);
    a.n(v.targetPlaneSlice);
  }
  function loadCopyPair(a, v) {
    v.source = a.s();
    v.target = a.s();
    v.mipLevels = a.n();
    v.numSlices = a.n();
    v.sourceMostDetailedMip = a.n();
    v.sourceFirstSlice = a.n();
    v.sourcePlaneSlice = a.n();
    v.targetMostDetailedMip = a.n();
    v.targetFirstSlice = a.n();
    v.targetPlaneSlice = a.n();
  }
  function saveMovePair(a, v) {
    a.s(v.source);
    a.s(v.target);
    a.n(v.mipLevels);
    a.n(v.numSlices);
    a.n(v.targetMostDetailedMip);
    a.n(v.targetFirstSlice);
    a.n(v.targetPlaneSlice);
  }
  function loadMovePair(a, v) {
    v.source = a.s();
    v.target = a.s();
    v.mipLevels = a.n();
    v.numSlices = a.n();
    v.targetMostDetailedMip = a.n();
    v.targetFirstSlice = a.n();
    v.targetPlaneSlice = a.n();
  }
  function savePipelineStatistics(a, v) {
    a.n(v.numRenderPasses);
    a.n(v.numManagedTextures);
    a.n(v.totalManagedTextures);
    a.n(v.numUploadBuffers);
    a.n(v.numUploadBufferViews);
    a.n(v.numFreeUploadBuffers);
    a.n(v.numFreeUploadBufferViews);
    a.n(v.numDescriptorSets);
    a.n(v.numFreeDescriptorSets);
    a.n(v.numInstancingBuffers);
    a.n(v.numInstancingUniformBlocks);
  }
  function loadPipelineStatistics(a, v) {
    v.numRenderPasses = a.n();
    v.numManagedTextures = a.n();
    v.totalManagedTextures = a.n();
    v.numUploadBuffers = a.n();
    v.numUploadBufferViews = a.n();
    v.numFreeUploadBuffers = a.n();
    v.numFreeUploadBufferViews = a.n();
    v.numDescriptorSets = a.n();
    v.numFreeDescriptorSets = a.n();
    v.numInstancingBuffers = a.n();
    v.numInstancingUniformBlocks = a.n();
  }
  _export({
    saveLightInfo: saveLightInfo,
    loadLightInfo: loadLightInfo,
    saveDescriptor: saveDescriptor,
    loadDescriptor: loadDescriptor,
    saveDescriptorBlock: saveDescriptorBlock,
    loadDescriptorBlock: loadDescriptorBlock,
    saveDescriptorBlockFlattened: saveDescriptorBlockFlattened,
    loadDescriptorBlockFlattened: loadDescriptorBlockFlattened,
    saveDescriptorBlockIndex: saveDescriptorBlockIndex,
    loadDescriptorBlockIndex: loadDescriptorBlockIndex,
    saveResolvePair: saveResolvePair,
    loadResolvePair: loadResolvePair,
    saveCopyPair: saveCopyPair,
    loadCopyPair: loadCopyPair,
    saveMovePair: saveMovePair,
    loadMovePair: loadMovePair,
    savePipelineStatistics: savePipelineStatistics,
    loadPipelineStatistics: loadPipelineStatistics,
    UpdateFrequency: void 0,
    ResourceResidency: void 0,
    QueueHint: void 0,
    ResourceDimension: void 0,
    ResourceFlags: void 0,
    SceneFlags: void 0,
    AccessType: void 0
  });
  return {
    setters: [function (_gfxIndexJs) {
      ResolveMode = _gfxIndexJs.ResolveMode;
      ShaderStageFlagBit = _gfxIndexJs.ShaderStageFlagBit;
      Type = _gfxIndexJs.Type;
      UniformBlock = _gfxIndexJs.UniformBlock;
    }, function (_serializationJs) {
      saveUniformBlock = _serializationJs.saveUniformBlock;
      loadUniformBlock = _serializationJs.loadUniformBlock;
    }, function (_coreMemopIndexJs) {
      RecyclePool = _coreMemopIndexJs.RecyclePool;
    }],
    execute: function () {
      (function (UpdateFrequency) {
        UpdateFrequency[UpdateFrequency["PER_INSTANCE"] = 0] = "PER_INSTANCE";
        UpdateFrequency[UpdateFrequency["PER_BATCH"] = 1] = "PER_BATCH";
        UpdateFrequency[UpdateFrequency["PER_PHASE"] = 2] = "PER_PHASE";
        UpdateFrequency[UpdateFrequency["PER_PASS"] = 3] = "PER_PASS";
        UpdateFrequency[UpdateFrequency["COUNT"] = 4] = "COUNT";
      })(UpdateFrequency || _export("UpdateFrequency", UpdateFrequency = {}));
      _export("ParameterType", ParameterType = {
        CONSTANTS: 0,
        CBV: 1,
        UAV: 2,
        SRV: 3,
        TABLE: 4,
        SSV: 5
      });
      (function (ResourceResidency) {
        ResourceResidency[ResourceResidency["MANAGED"] = 0] = "MANAGED";
        ResourceResidency[ResourceResidency["MEMORYLESS"] = 1] = "MEMORYLESS";
        ResourceResidency[ResourceResidency["PERSISTENT"] = 2] = "PERSISTENT";
        ResourceResidency[ResourceResidency["EXTERNAL"] = 3] = "EXTERNAL";
        ResourceResidency[ResourceResidency["BACKBUFFER"] = 4] = "BACKBUFFER";
      })(ResourceResidency || _export("ResourceResidency", ResourceResidency = {}));
      (function (QueueHint) {
        QueueHint[QueueHint["NONE"] = 0] = "NONE";
        QueueHint[QueueHint["OPAQUE"] = 1] = "OPAQUE";
        QueueHint[QueueHint["MASK"] = 2] = "MASK";
        QueueHint[QueueHint["BLEND"] = 3] = "BLEND";
        QueueHint[QueueHint["RENDER_OPAQUE"] = 1] = "RENDER_OPAQUE";
        QueueHint[QueueHint["RENDER_CUTOUT"] = 2] = "RENDER_CUTOUT";
        QueueHint[QueueHint["RENDER_TRANSPARENT"] = 3] = "RENDER_TRANSPARENT";
      })(QueueHint || _export("QueueHint", QueueHint = {}));
      (function (ResourceDimension) {
        ResourceDimension[ResourceDimension["BUFFER"] = 0] = "BUFFER";
        ResourceDimension[ResourceDimension["TEXTURE1D"] = 1] = "TEXTURE1D";
        ResourceDimension[ResourceDimension["TEXTURE2D"] = 2] = "TEXTURE2D";
        ResourceDimension[ResourceDimension["TEXTURE3D"] = 3] = "TEXTURE3D";
      })(ResourceDimension || _export("ResourceDimension", ResourceDimension = {}));
      (function (ResourceFlags) {
        ResourceFlags[ResourceFlags["NONE"] = 0] = "NONE";
        ResourceFlags[ResourceFlags["UNIFORM"] = 1] = "UNIFORM";
        ResourceFlags[ResourceFlags["INDIRECT"] = 2] = "INDIRECT";
        ResourceFlags[ResourceFlags["STORAGE"] = 4] = "STORAGE";
        ResourceFlags[ResourceFlags["SAMPLED"] = 8] = "SAMPLED";
        ResourceFlags[ResourceFlags["COLOR_ATTACHMENT"] = 16] = "COLOR_ATTACHMENT";
        ResourceFlags[ResourceFlags["DEPTH_STENCIL_ATTACHMENT"] = 32] = "DEPTH_STENCIL_ATTACHMENT";
        ResourceFlags[ResourceFlags["INPUT_ATTACHMENT"] = 64] = "INPUT_ATTACHMENT";
        ResourceFlags[ResourceFlags["SHADING_RATE"] = 128] = "SHADING_RATE";
        ResourceFlags[ResourceFlags["TRANSFER_SRC"] = 256] = "TRANSFER_SRC";
        ResourceFlags[ResourceFlags["TRANSFER_DST"] = 512] = "TRANSFER_DST";
      })(ResourceFlags || _export("ResourceFlags", ResourceFlags = {}));
      _export("TaskType", TaskType = {
        SYNC: 0,
        ASYNC: 1
      });
      (function (SceneFlags) {
        SceneFlags[SceneFlags["NONE"] = 0] = "NONE";
        SceneFlags[SceneFlags["OPAQUE"] = 1] = "OPAQUE";
        SceneFlags[SceneFlags["MASK"] = 2] = "MASK";
        SceneFlags[SceneFlags["BLEND"] = 4] = "BLEND";
        SceneFlags[SceneFlags["OPAQUE_OBJECT"] = 1] = "OPAQUE_OBJECT";
        SceneFlags[SceneFlags["CUTOUT_OBJECT"] = 2] = "CUTOUT_OBJECT";
        SceneFlags[SceneFlags["TRANSPARENT_OBJECT"] = 4] = "TRANSPARENT_OBJECT";
        SceneFlags[SceneFlags["SHADOW_CASTER"] = 8] = "SHADOW_CASTER";
        SceneFlags[SceneFlags["UI"] = 16] = "UI";
        SceneFlags[SceneFlags["DEFAULT_LIGHTING"] = 32] = "DEFAULT_LIGHTING";
        SceneFlags[SceneFlags["VOLUMETRIC_LIGHTING"] = 64] = "VOLUMETRIC_LIGHTING";
        SceneFlags[SceneFlags["CLUSTERED_LIGHTING"] = 128] = "CLUSTERED_LIGHTING";
        SceneFlags[SceneFlags["PLANAR_SHADOW"] = 256] = "PLANAR_SHADOW";
        SceneFlags[SceneFlags["GEOMETRY"] = 512] = "GEOMETRY";
        SceneFlags[SceneFlags["PROFILER"] = 1024] = "PROFILER";
        SceneFlags[SceneFlags["DRAW_INSTANCING"] = 2048] = "DRAW_INSTANCING";
        SceneFlags[SceneFlags["DRAW_NON_INSTANCING"] = 4096] = "DRAW_NON_INSTANCING";
        SceneFlags[SceneFlags["REFLECTION_PROBE"] = 8192] = "REFLECTION_PROBE";
        SceneFlags[SceneFlags["GPU_DRIVEN"] = 16384] = "GPU_DRIVEN";
        SceneFlags[SceneFlags["NON_BUILTIN"] = 32768] = "NON_BUILTIN";
        SceneFlags[SceneFlags["ALL"] = 4294967295] = "ALL";
      })(SceneFlags || _export("SceneFlags", SceneFlags = {}));
      _export("LightingMode", LightingMode = {
        NONE: 0,
        DEFAULT: 1,
        CLUSTERED: 2
      });
      _export("AttachmentType", AttachmentType = {
        RENDER_TARGET: 0,
        DEPTH_STENCIL: 1,
        SHADING_RATE: 2
      });
      (function (AccessType) {
        AccessType[AccessType["READ"] = 0] = "READ";
        AccessType[AccessType["READ_WRITE"] = 1] = "READ_WRITE";
        AccessType[AccessType["WRITE"] = 2] = "WRITE";
      })(AccessType || _export("AccessType", AccessType = {}));
      _export("ClearValueType", ClearValueType = {
        NONE: 0,
        FLOAT_TYPE: 1,
        INT_TYPE: 2
      });
      _export("LightInfo", LightInfo = /*#__PURE__*/function () {
        function LightInfo(light, level, culledByLight, probe) {
          if (light === void 0) {
            light = null;
          }
          if (level === void 0) {
            level = 0;
          }
          if (culledByLight === void 0) {
            culledByLight = false;
          }
          if (probe === void 0) {
            probe = null;
          }
          this.light = light;
          this.probe = probe;
          this.level = level;
          this.culledByLight = culledByLight;
        }
        var _proto = LightInfo.prototype;
        _proto.reset = function reset(light, level, culledByLight, probe) {
          this.light = light;
          this.probe = probe;
          this.level = level;
          this.culledByLight = culledByLight;
        };
        return LightInfo;
      }());
      _export("DescriptorTypeOrder", DescriptorTypeOrder = {
        UNIFORM_BUFFER: 0,
        DYNAMIC_UNIFORM_BUFFER: 1,
        SAMPLER_TEXTURE: 2,
        SAMPLER: 3,
        TEXTURE: 4,
        STORAGE_BUFFER: 5,
        DYNAMIC_STORAGE_BUFFER: 6,
        STORAGE_IMAGE: 7,
        INPUT_ATTACHMENT: 8
      });
      _export("Descriptor", Descriptor = /*#__PURE__*/function () {
        function Descriptor(type) {
          if (type === void 0) {
            type = Type.UNKNOWN;
          }
          this.count = 1;
          this.type = type;
        }
        var _proto2 = Descriptor.prototype;
        _proto2.reset = function reset(type) {
          this.type = type;
          this.count = 1;
        };
        return Descriptor;
      }());
      _export("DescriptorBlock", DescriptorBlock = /*#__PURE__*/function () {
        function DescriptorBlock() {
          this.descriptors = new Map();
          this.uniformBlocks = new Map();
          this.capacity = 0;
          this.count = 0;
        }
        var _proto3 = DescriptorBlock.prototype;
        _proto3.reset = function reset() {
          this.descriptors.clear();
          this.uniformBlocks.clear();
          this.capacity = 0;
          this.count = 0;
        };
        return DescriptorBlock;
      }());
      _export("DescriptorBlockFlattened", DescriptorBlockFlattened = /*#__PURE__*/function () {
        function DescriptorBlockFlattened() {
          this.descriptorNames = [];
          this.uniformBlockNames = [];
          this.descriptors = [];
          this.uniformBlocks = [];
          this.capacity = 0;
          this.count = 0;
        }
        var _proto4 = DescriptorBlockFlattened.prototype;
        _proto4.reset = function reset() {
          this.descriptorNames.length = 0;
          this.uniformBlockNames.length = 0;
          this.descriptors.length = 0;
          this.uniformBlocks.length = 0;
          this.capacity = 0;
          this.count = 0;
        };
        return DescriptorBlockFlattened;
      }());
      _export("DescriptorBlockIndex", DescriptorBlockIndex = function DescriptorBlockIndex(updateFrequency, parameterType, descriptorType, visibility) {
        if (updateFrequency === void 0) {
          updateFrequency = UpdateFrequency.PER_INSTANCE;
        }
        if (parameterType === void 0) {
          parameterType = ParameterType.CONSTANTS;
        }
        if (descriptorType === void 0) {
          descriptorType = DescriptorTypeOrder.UNIFORM_BUFFER;
        }
        if (visibility === void 0) {
          visibility = ShaderStageFlagBit.NONE;
        }
        this.updateFrequency = updateFrequency;
        this.parameterType = parameterType;
        this.descriptorType = descriptorType;
        this.visibility = visibility;
      });
      _export("ResolveFlags", ResolveFlags = {
        NONE: 0,
        COLOR: 1,
        DEPTH: 2,
        STENCIL: 4
      });
      _export("ResolvePair", ResolvePair = /*#__PURE__*/function () {
        function ResolvePair(source, target, resolveFlags, mode, mode1) {
          if (source === void 0) {
            source = '';
          }
          if (target === void 0) {
            target = '';
          }
          if (resolveFlags === void 0) {
            resolveFlags = ResolveFlags.NONE;
          }
          if (mode === void 0) {
            mode = ResolveMode.SAMPLE_ZERO;
          }
          if (mode1 === void 0) {
            mode1 = ResolveMode.SAMPLE_ZERO;
          }
          this.source = source;
          this.target = target;
          this.resolveFlags = resolveFlags;
          this.mode = mode;
          this.mode1 = mode1;
        }
        var _proto5 = ResolvePair.prototype;
        _proto5.reset = function reset(source, target, resolveFlags, mode, mode1) {
          this.source = source;
          this.target = target;
          this.resolveFlags = resolveFlags;
          this.mode = mode;
          this.mode1 = mode1;
        };
        return ResolvePair;
      }());
      _export("CopyPair", CopyPair = /*#__PURE__*/function () {
        function CopyPair(source, target, mipLevels, numSlices, sourceMostDetailedMip, sourceFirstSlice, sourcePlaneSlice, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice) {
          if (source === void 0) {
            source = '';
          }
          if (target === void 0) {
            target = '';
          }
          if (mipLevels === void 0) {
            mipLevels = 0xFFFFFFFF;
          }
          if (numSlices === void 0) {
            numSlices = 0xFFFFFFFF;
          }
          if (sourceMostDetailedMip === void 0) {
            sourceMostDetailedMip = 0;
          }
          if (sourceFirstSlice === void 0) {
            sourceFirstSlice = 0;
          }
          if (sourcePlaneSlice === void 0) {
            sourcePlaneSlice = 0;
          }
          if (targetMostDetailedMip === void 0) {
            targetMostDetailedMip = 0;
          }
          if (targetFirstSlice === void 0) {
            targetFirstSlice = 0;
          }
          if (targetPlaneSlice === void 0) {
            targetPlaneSlice = 0;
          }
          this.source = source;
          this.target = target;
          this.mipLevels = mipLevels;
          this.numSlices = numSlices;
          this.sourceMostDetailedMip = sourceMostDetailedMip;
          this.sourceFirstSlice = sourceFirstSlice;
          this.sourcePlaneSlice = sourcePlaneSlice;
          this.targetMostDetailedMip = targetMostDetailedMip;
          this.targetFirstSlice = targetFirstSlice;
          this.targetPlaneSlice = targetPlaneSlice;
        }
        var _proto6 = CopyPair.prototype;
        _proto6.reset = function reset(source, target, mipLevels, numSlices, sourceMostDetailedMip, sourceFirstSlice, sourcePlaneSlice, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice) {
          this.source = source;
          this.target = target;
          this.mipLevels = mipLevels;
          this.numSlices = numSlices;
          this.sourceMostDetailedMip = sourceMostDetailedMip;
          this.sourceFirstSlice = sourceFirstSlice;
          this.sourcePlaneSlice = sourcePlaneSlice;
          this.targetMostDetailedMip = targetMostDetailedMip;
          this.targetFirstSlice = targetFirstSlice;
          this.targetPlaneSlice = targetPlaneSlice;
        };
        return CopyPair;
      }());
      _export("UploadPair", UploadPair = /*#__PURE__*/function () {
        function UploadPair(source, target, mipLevels, numSlices, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice) {
          if (source === void 0) {
            source = new Uint8Array(0);
          }
          if (target === void 0) {
            target = '';
          }
          if (mipLevels === void 0) {
            mipLevels = 0xFFFFFFFF;
          }
          if (numSlices === void 0) {
            numSlices = 0xFFFFFFFF;
          }
          if (targetMostDetailedMip === void 0) {
            targetMostDetailedMip = 0;
          }
          if (targetFirstSlice === void 0) {
            targetFirstSlice = 0;
          }
          if (targetPlaneSlice === void 0) {
            targetPlaneSlice = 0;
          }
          this.source = source;
          this.target = target;
          this.mipLevels = mipLevels;
          this.numSlices = numSlices;
          this.targetMostDetailedMip = targetMostDetailedMip;
          this.targetFirstSlice = targetFirstSlice;
          this.targetPlaneSlice = targetPlaneSlice;
        }
        var _proto7 = UploadPair.prototype;
        _proto7.reset = function reset(target, mipLevels, numSlices, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice) {
          // source: Uint8Array size unchanged
          this.target = target;
          this.mipLevels = mipLevels;
          this.numSlices = numSlices;
          this.targetMostDetailedMip = targetMostDetailedMip;
          this.targetFirstSlice = targetFirstSlice;
          this.targetPlaneSlice = targetPlaneSlice;
        };
        return UploadPair;
      }());
      _export("MovePair", MovePair = /*#__PURE__*/function () {
        function MovePair(source, target, mipLevels, numSlices, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice) {
          if (source === void 0) {
            source = '';
          }
          if (target === void 0) {
            target = '';
          }
          if (mipLevels === void 0) {
            mipLevels = 0xFFFFFFFF;
          }
          if (numSlices === void 0) {
            numSlices = 0xFFFFFFFF;
          }
          if (targetMostDetailedMip === void 0) {
            targetMostDetailedMip = 0;
          }
          if (targetFirstSlice === void 0) {
            targetFirstSlice = 0;
          }
          if (targetPlaneSlice === void 0) {
            targetPlaneSlice = 0;
          }
          this.source = source;
          this.target = target;
          this.mipLevels = mipLevels;
          this.numSlices = numSlices;
          this.targetMostDetailedMip = targetMostDetailedMip;
          this.targetFirstSlice = targetFirstSlice;
          this.targetPlaneSlice = targetPlaneSlice;
        }
        var _proto8 = MovePair.prototype;
        _proto8.reset = function reset(source, target, mipLevels, numSlices, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice) {
          this.source = source;
          this.target = target;
          this.mipLevels = mipLevels;
          this.numSlices = numSlices;
          this.targetMostDetailedMip = targetMostDetailedMip;
          this.targetFirstSlice = targetFirstSlice;
          this.targetPlaneSlice = targetPlaneSlice;
        };
        return MovePair;
      }());
      _export("PipelineStatistics", PipelineStatistics = /*#__PURE__*/function () {
        function PipelineStatistics() {
          this.numRenderPasses = 0;
          this.numManagedTextures = 0;
          this.totalManagedTextures = 0;
          this.numUploadBuffers = 0;
          this.numUploadBufferViews = 0;
          this.numFreeUploadBuffers = 0;
          this.numFreeUploadBufferViews = 0;
          this.numDescriptorSets = 0;
          this.numFreeDescriptorSets = 0;
          this.numInstancingBuffers = 0;
          this.numInstancingUniformBlocks = 0;
        }
        var _proto9 = PipelineStatistics.prototype;
        _proto9.reset = function reset() {
          this.numRenderPasses = 0;
          this.numManagedTextures = 0;
          this.totalManagedTextures = 0;
          this.numUploadBuffers = 0;
          this.numUploadBufferViews = 0;
          this.numFreeUploadBuffers = 0;
          this.numFreeUploadBufferViews = 0;
          this.numDescriptorSets = 0;
          this.numFreeDescriptorSets = 0;
          this.numInstancingBuffers = 0;
          this.numInstancingUniformBlocks = 0;
        };
        return PipelineStatistics;
      }());
      _export("RenderCommonObjectPool", RenderCommonObjectPool = /*#__PURE__*/function () {
        function RenderCommonObjectPool() {
          this.li = createPool(LightInfo);
          this.d = createPool(Descriptor);
          this.db = createPool(DescriptorBlock);
          this.dbf = createPool(DescriptorBlockFlattened);
          this.dbi = createPool(DescriptorBlockIndex);
          this.rp = createPool(ResolvePair);
          this.cp = createPool(CopyPair);
          this.up = createPool(UploadPair);
          this.mp = createPool(MovePair);
          this.ps = createPool(PipelineStatistics);
        }
        var _proto10 = RenderCommonObjectPool.prototype;
        _proto10.reset = function reset() {
          this.li.reset(); // LightInfo
          this.d.reset(); // Descriptor
          this.db.reset(); // DescriptorBlock
          this.dbf.reset(); // DescriptorBlockFlattened
          this.dbi.reset(); // DescriptorBlockIndex
          this.rp.reset(); // ResolvePair
          this.cp.reset(); // CopyPair
          this.up.reset(); // UploadPair
          this.mp.reset(); // MovePair
          this.ps.reset(); // PipelineStatistics
        };
        _proto10.createLightInfo = function createLightInfo(light, level, culledByLight, probe) {
          if (light === void 0) {
            light = null;
          }
          if (level === void 0) {
            level = 0;
          }
          if (culledByLight === void 0) {
            culledByLight = false;
          }
          if (probe === void 0) {
            probe = null;
          }
          var v = this.li.add(); // LightInfo
          v.reset(light, level, culledByLight, probe);
          return v;
        };
        _proto10.createDescriptor = function createDescriptor(type) {
          if (type === void 0) {
            type = Type.UNKNOWN;
          }
          var v = this.d.add(); // Descriptor
          v.reset(type);
          return v;
        };
        _proto10.createDescriptorBlock = function createDescriptorBlock() {
          var v = this.db.add(); // DescriptorBlock
          v.reset();
          return v;
        };
        _proto10.createDescriptorBlockFlattened = function createDescriptorBlockFlattened() {
          var v = this.dbf.add(); // DescriptorBlockFlattened
          v.reset();
          return v;
        };
        _proto10.createDescriptorBlockIndex = function createDescriptorBlockIndex(updateFrequency, parameterType, descriptorType, visibility) {
          if (updateFrequency === void 0) {
            updateFrequency = UpdateFrequency.PER_INSTANCE;
          }
          if (parameterType === void 0) {
            parameterType = ParameterType.CONSTANTS;
          }
          if (descriptorType === void 0) {
            descriptorType = DescriptorTypeOrder.UNIFORM_BUFFER;
          }
          if (visibility === void 0) {
            visibility = ShaderStageFlagBit.NONE;
          }
          var v = this.dbi.add(); // DescriptorBlockIndex
          v.updateFrequency = updateFrequency;
          v.parameterType = parameterType;
          v.descriptorType = descriptorType;
          v.visibility = visibility;
          return v;
        };
        _proto10.createResolvePair = function createResolvePair(source, target, resolveFlags, mode, mode1) {
          if (source === void 0) {
            source = '';
          }
          if (target === void 0) {
            target = '';
          }
          if (resolveFlags === void 0) {
            resolveFlags = ResolveFlags.NONE;
          }
          if (mode === void 0) {
            mode = ResolveMode.SAMPLE_ZERO;
          }
          if (mode1 === void 0) {
            mode1 = ResolveMode.SAMPLE_ZERO;
          }
          var v = this.rp.add(); // ResolvePair
          v.reset(source, target, resolveFlags, mode, mode1);
          return v;
        };
        _proto10.createCopyPair = function createCopyPair(source, target, mipLevels, numSlices, sourceMostDetailedMip, sourceFirstSlice, sourcePlaneSlice, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice) {
          if (source === void 0) {
            source = '';
          }
          if (target === void 0) {
            target = '';
          }
          if (mipLevels === void 0) {
            mipLevels = 0xFFFFFFFF;
          }
          if (numSlices === void 0) {
            numSlices = 0xFFFFFFFF;
          }
          if (sourceMostDetailedMip === void 0) {
            sourceMostDetailedMip = 0;
          }
          if (sourceFirstSlice === void 0) {
            sourceFirstSlice = 0;
          }
          if (sourcePlaneSlice === void 0) {
            sourcePlaneSlice = 0;
          }
          if (targetMostDetailedMip === void 0) {
            targetMostDetailedMip = 0;
          }
          if (targetFirstSlice === void 0) {
            targetFirstSlice = 0;
          }
          if (targetPlaneSlice === void 0) {
            targetPlaneSlice = 0;
          }
          var v = this.cp.add(); // CopyPair
          v.reset(source, target, mipLevels, numSlices, sourceMostDetailedMip, sourceFirstSlice, sourcePlaneSlice, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice);
          return v;
        };
        _proto10.createUploadPair = function createUploadPair(target, mipLevels, numSlices, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice) {
          if (target === void 0) {
            target = '';
          }
          if (mipLevels === void 0) {
            mipLevels = 0xFFFFFFFF;
          }
          if (numSlices === void 0) {
            numSlices = 0xFFFFFFFF;
          }
          if (targetMostDetailedMip === void 0) {
            targetMostDetailedMip = 0;
          }
          if (targetFirstSlice === void 0) {
            targetFirstSlice = 0;
          }
          if (targetPlaneSlice === void 0) {
            targetPlaneSlice = 0;
          }
          var v = this.up.add(); // UploadPair
          v.reset(target, mipLevels, numSlices, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice);
          return v;
        };
        _proto10.createMovePair = function createMovePair(source, target, mipLevels, numSlices, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice) {
          if (source === void 0) {
            source = '';
          }
          if (target === void 0) {
            target = '';
          }
          if (mipLevels === void 0) {
            mipLevels = 0xFFFFFFFF;
          }
          if (numSlices === void 0) {
            numSlices = 0xFFFFFFFF;
          }
          if (targetMostDetailedMip === void 0) {
            targetMostDetailedMip = 0;
          }
          if (targetFirstSlice === void 0) {
            targetFirstSlice = 0;
          }
          if (targetPlaneSlice === void 0) {
            targetPlaneSlice = 0;
          }
          var v = this.mp.add(); // MovePair
          v.reset(source, target, mipLevels, numSlices, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice);
          return v;
        };
        _proto10.createPipelineStatistics = function createPipelineStatistics() {
          var v = this.ps.add(); // PipelineStatistics
          v.reset();
          return v;
        };
        return RenderCommonObjectPool;
      }());
    }
  };
});