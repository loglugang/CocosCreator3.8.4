System.register("q-bundled:///fs/cocos/rendering/custom/layout-graph.js", ["./graph.js", "../../gfx/index.js", "./types.js", "./serialization.js", "../../core/memop/index.js"], function (_export, _context) {
  "use strict";

  var AdjI, ED, InEI, OutE, OutEI, findRelative, getPath, DescriptorSetLayoutInfo, ShaderStageFlagBit, Type, UniformBlock, DescriptorBlock, saveDescriptorBlock, loadDescriptorBlock, DescriptorBlockIndex, saveDescriptorBlockIndex, loadDescriptorBlockIndex, DescriptorTypeOrder, saveUniformBlock, loadUniformBlock, saveDescriptorSetLayoutInfo, loadDescriptorSetLayoutInfo, RecyclePool, DescriptorDB, RenderPhase, RenderPassType, LayoutGraphValue, LayoutGraphVertex, LayoutGraphComponent, LayoutGraph, UniformData, UniformBlockData, DescriptorData, DescriptorBlockData, DescriptorSetLayoutData, DescriptorSetData, PipelineLayoutData, ShaderBindingData, ShaderLayoutData, TechniqueData, EffectData, ShaderProgramData, RenderStageData, RenderPhaseData, LayoutGraphDataValue, LayoutGraphDataVertex, LayoutGraphDataComponent, LayoutGraphData, LayoutGraphObjectPool;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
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
  function getLayoutGraphValueName(e) {
    switch (e) {
      case LayoutGraphValue.RenderStage:
        return 'RenderStage';
      case LayoutGraphValue.RenderPhase:
        return 'RenderPhase';
      default:
        return '';
    }
  }
  function getLayoutGraphDataValueName(e) {
    switch (e) {
      case LayoutGraphDataValue.RenderStage:
        return 'RenderStage';
      case LayoutGraphDataValue.RenderPhase:
        return 'RenderPhase';
      default:
        return '';
    }
  }
  function createPool(Constructor) {
    return new RecyclePool(function () {
      return new Constructor();
    }, 16);
  }
  function saveDescriptorDB(a, v) {
    a.n(v.blocks.size); // Map<string, DescriptorBlock>
    for (var _iterator11 = _createForOfIteratorHelperLoose(v.blocks), _step11; !(_step11 = _iterator11()).done;) {
      var _step11$value = _step11.value,
        k1 = _step11$value[0],
        v1 = _step11$value[1];
      saveDescriptorBlockIndex(a, JSON.parse(k1));
      saveDescriptorBlock(a, v1);
    }
  }
  function loadDescriptorDB(a, v) {
    var sz = 0;
    sz = a.n(); // Map<string, DescriptorBlock>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var k1 = new DescriptorBlockIndex();
      loadDescriptorBlockIndex(a, k1);
      var v1 = new DescriptorBlock();
      loadDescriptorBlock(a, v1);
      v.blocks.set(JSON.stringify(k1), v1);
    }
  }
  function saveRenderPhase(a, v) {
    a.n(v.shaders.size); // Set<string>
    for (var _iterator12 = _createForOfIteratorHelperLoose(v.shaders), _step12; !(_step12 = _iterator12()).done;) {
      var v1 = _step12.value;
      a.s(v1);
    }
  }
  function loadRenderPhase(a, v) {
    var sz = 0;
    sz = a.n(); // Set<string>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var v1 = a.s();
      v.shaders.add(v1);
    }
  }
  function saveLayoutGraph(a, g) {
    var numVertices = g.nv();
    var numEdges = g.ne();
    a.n(numVertices);
    a.n(numEdges);
    var numStages = 0;
    var numPhases = 0;
    for (var _iterator13 = _createForOfIteratorHelperLoose(g.v()), _step13; !(_step13 = _iterator13()).done;) {
      var v = _step13.value;
      switch (g.w(v)) {
        case LayoutGraphValue.RenderStage:
          numStages += 1;
          break;
        case LayoutGraphValue.RenderPhase:
          numPhases += 1;
          break;
        default:
          break;
      }
    }
    a.n(numStages);
    a.n(numPhases);
    for (var _iterator14 = _createForOfIteratorHelperLoose(g.v()), _step14; !(_step14 = _iterator14()).done;) {
      var _v = _step14.value;
      a.n(g.w(_v));
      a.n(g.getParent(_v));
      a.s(g.getName(_v));
      saveDescriptorDB(a, g.getDescriptors(_v));
      switch (g.w(_v)) {
        case LayoutGraphValue.RenderStage:
          a.n(g.x[_v].j);
          break;
        case LayoutGraphValue.RenderPhase:
          saveRenderPhase(a, g.x[_v].j);
          break;
        default:
          break;
      }
    }
  }
  function loadLayoutGraph(a, g) {
    var numVertices = a.n();
    var numEdges = a.n();
    var numStages = a.n();
    var numPhases = a.n();
    for (var v = 0; v !== numVertices; ++v) {
      var _id = a.n();
      var u = a.n();
      var name = a.s();
      var descriptors = new DescriptorDB();
      loadDescriptorDB(a, descriptors);
      switch (_id) {
        case LayoutGraphValue.RenderStage:
          {
            var _renderStage = a.n();
            g.addVertex(LayoutGraphValue.RenderStage, _renderStage, name, descriptors, u);
            break;
          }
        case LayoutGraphValue.RenderPhase:
          {
            var _renderPhase = new RenderPhase();
            loadRenderPhase(a, _renderPhase);
            g.addVertex(LayoutGraphValue.RenderPhase, _renderPhase, name, descriptors, u);
            break;
          }
        default:
          break;
      }
    }
  }
  function saveUniformData(a, v) {
    a.n(v.uniformID);
    a.n(v.uniformType);
    a.n(v.offset);
    a.n(v.size);
  }
  function loadUniformData(a, v) {
    v.uniformID = a.n();
    v.uniformType = a.n();
    v.offset = a.n();
    v.size = a.n();
  }
  function saveUniformBlockData(a, v) {
    a.n(v.bufferSize);
    a.n(v.uniforms.length); // UniformData[]
    for (var _iterator15 = _createForOfIteratorHelperLoose(v.uniforms), _step15; !(_step15 = _iterator15()).done;) {
      var v1 = _step15.value;
      saveUniformData(a, v1);
    }
  }
  function loadUniformBlockData(a, v) {
    v.bufferSize = a.n();
    var sz = 0;
    sz = a.n(); // UniformData[]
    v.uniforms.length = sz;
    for (var i1 = 0; i1 !== sz; ++i1) {
      var v1 = new UniformData();
      loadUniformData(a, v1);
      v.uniforms[i1] = v1;
    }
  }
  function saveDescriptorData(a, v) {
    a.n(v.descriptorID);
    a.n(v.type);
    a.n(v.count);
  }
  function loadDescriptorData(a, v) {
    v.descriptorID = a.n();
    v.type = a.n();
    v.count = a.n();
  }
  function saveDescriptorBlockData(a, v) {
    a.n(v.type);
    a.n(v.visibility);
    a.n(v.offset);
    a.n(v.capacity);
    a.n(v.descriptors.length); // DescriptorData[]
    for (var _iterator16 = _createForOfIteratorHelperLoose(v.descriptors), _step16; !(_step16 = _iterator16()).done;) {
      var v1 = _step16.value;
      saveDescriptorData(a, v1);
    }
  }
  function loadDescriptorBlockData(a, v) {
    v.type = a.n();
    v.visibility = a.n();
    v.offset = a.n();
    v.capacity = a.n();
    var sz = 0;
    sz = a.n(); // DescriptorData[]
    v.descriptors.length = sz;
    for (var i1 = 0; i1 !== sz; ++i1) {
      var v1 = new DescriptorData();
      loadDescriptorData(a, v1);
      v.descriptors[i1] = v1;
    }
  }
  function saveDescriptorSetLayoutData(a, v) {
    a.n(v.slot);
    a.n(v.capacity);
    a.n(v.uniformBlockCapacity);
    a.n(v.samplerTextureCapacity);
    a.n(v.descriptorBlocks.length); // DescriptorBlockData[]
    for (var _iterator17 = _createForOfIteratorHelperLoose(v.descriptorBlocks), _step17; !(_step17 = _iterator17()).done;) {
      var v1 = _step17.value;
      saveDescriptorBlockData(a, v1);
    }
    a.n(v.uniformBlocks.size); // Map<number, UniformBlock>
    for (var _iterator18 = _createForOfIteratorHelperLoose(v.uniformBlocks), _step18; !(_step18 = _iterator18()).done;) {
      var _step18$value = _step18.value,
        k1 = _step18$value[0],
        _v2 = _step18$value[1];
      a.n(k1);
      saveUniformBlock(a, _v2);
    }
    a.n(v.bindingMap.size); // Map<number, number>
    for (var _iterator19 = _createForOfIteratorHelperLoose(v.bindingMap), _step19; !(_step19 = _iterator19()).done;) {
      var _step19$value = _step19.value,
        _k = _step19$value[0],
        _v3 = _step19$value[1];
      a.n(_k);
      a.n(_v3);
    }
  }
  function loadDescriptorSetLayoutData(a, v) {
    v.slot = a.n();
    v.capacity = a.n();
    v.uniformBlockCapacity = a.n();
    v.samplerTextureCapacity = a.n();
    var sz = 0;
    sz = a.n(); // DescriptorBlockData[]
    v.descriptorBlocks.length = sz;
    for (var i1 = 0; i1 !== sz; ++i1) {
      var v1 = new DescriptorBlockData();
      loadDescriptorBlockData(a, v1);
      v.descriptorBlocks[i1] = v1;
    }
    sz = a.n(); // Map<number, UniformBlock>
    for (var _i = 0; _i !== sz; ++_i) {
      var k1 = a.n();
      var _v4 = new UniformBlock();
      loadUniformBlock(a, _v4);
      v.uniformBlocks.set(k1, _v4);
    }
    sz = a.n(); // Map<number, number>
    for (var _i2 = 0; _i2 !== sz; ++_i2) {
      var _k2 = a.n();
      var _v5 = a.n();
      v.bindingMap.set(_k2, _v5);
    }
  }
  function saveDescriptorSetData(a, v) {
    saveDescriptorSetLayoutData(a, v.descriptorSetLayoutData);
    saveDescriptorSetLayoutInfo(a, v.descriptorSetLayoutInfo);
    // skip, v.descriptorSetLayout: DescriptorSetLayout
    // skip, v.descriptorSet: DescriptorSet
  }

  function loadDescriptorSetData(a, v) {
    loadDescriptorSetLayoutData(a, v.descriptorSetLayoutData);
    loadDescriptorSetLayoutInfo(a, v.descriptorSetLayoutInfo);
    // skip, v.descriptorSetLayout: DescriptorSetLayout
    // skip, v.descriptorSet: DescriptorSet
  }

  function savePipelineLayoutData(a, v) {
    a.n(v.descriptorSets.size); // Map<UpdateFrequency, DescriptorSetData>
    for (var _iterator20 = _createForOfIteratorHelperLoose(v.descriptorSets), _step20; !(_step20 = _iterator20()).done;) {
      var _step20$value = _step20.value,
        k1 = _step20$value[0],
        v1 = _step20$value[1];
      a.n(k1);
      saveDescriptorSetData(a, v1);
    }
  }
  function loadPipelineLayoutData(a, v) {
    var sz = 0;
    sz = a.n(); // Map<UpdateFrequency, DescriptorSetData>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var k1 = a.n();
      var v1 = new DescriptorSetData();
      loadDescriptorSetData(a, v1);
      v.descriptorSets.set(k1, v1);
    }
  }
  function saveShaderBindingData(a, v) {
    a.n(v.descriptorBindings.size); // Map<number, number>
    for (var _iterator21 = _createForOfIteratorHelperLoose(v.descriptorBindings), _step21; !(_step21 = _iterator21()).done;) {
      var _step21$value = _step21.value,
        k1 = _step21$value[0],
        v1 = _step21$value[1];
      a.n(k1);
      a.n(v1);
    }
  }
  function loadShaderBindingData(a, v) {
    var sz = 0;
    sz = a.n(); // Map<number, number>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var k1 = a.n();
      var v1 = a.n();
      v.descriptorBindings.set(k1, v1);
    }
  }
  function saveShaderLayoutData(a, v) {
    a.n(v.layoutData.size); // Map<UpdateFrequency, DescriptorSetLayoutData>
    for (var _iterator22 = _createForOfIteratorHelperLoose(v.layoutData), _step22; !(_step22 = _iterator22()).done;) {
      var _step22$value = _step22.value,
        k1 = _step22$value[0],
        v1 = _step22$value[1];
      a.n(k1);
      saveDescriptorSetLayoutData(a, v1);
    }
    a.n(v.bindingData.size); // Map<UpdateFrequency, ShaderBindingData>
    for (var _iterator23 = _createForOfIteratorHelperLoose(v.bindingData), _step23; !(_step23 = _iterator23()).done;) {
      var _step23$value = _step23.value,
        _k3 = _step23$value[0],
        _v6 = _step23$value[1];
      a.n(_k3);
      saveShaderBindingData(a, _v6);
    }
  }
  function loadShaderLayoutData(a, v) {
    var sz = 0;
    sz = a.n(); // Map<UpdateFrequency, DescriptorSetLayoutData>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var k1 = a.n();
      var v1 = new DescriptorSetLayoutData();
      loadDescriptorSetLayoutData(a, v1);
      v.layoutData.set(k1, v1);
    }
    sz = a.n(); // Map<UpdateFrequency, ShaderBindingData>
    for (var _i3 = 0; _i3 !== sz; ++_i3) {
      var _k4 = a.n();
      var _v7 = new ShaderBindingData();
      loadShaderBindingData(a, _v7);
      v.bindingData.set(_k4, _v7);
    }
  }
  function saveTechniqueData(a, v) {
    a.n(v.passes.length); // ShaderLayoutData[]
    for (var _iterator24 = _createForOfIteratorHelperLoose(v.passes), _step24; !(_step24 = _iterator24()).done;) {
      var v1 = _step24.value;
      saveShaderLayoutData(a, v1);
    }
  }
  function loadTechniqueData(a, v) {
    var sz = 0;
    sz = a.n(); // ShaderLayoutData[]
    v.passes.length = sz;
    for (var i1 = 0; i1 !== sz; ++i1) {
      var v1 = new ShaderLayoutData();
      loadShaderLayoutData(a, v1);
      v.passes[i1] = v1;
    }
  }
  function saveEffectData(a, v) {
    a.n(v.techniques.size); // Map<string, TechniqueData>
    for (var _iterator25 = _createForOfIteratorHelperLoose(v.techniques), _step25; !(_step25 = _iterator25()).done;) {
      var _step25$value = _step25.value,
        k1 = _step25$value[0],
        v1 = _step25$value[1];
      a.s(k1);
      saveTechniqueData(a, v1);
    }
  }
  function loadEffectData(a, v) {
    var sz = 0;
    sz = a.n(); // Map<string, TechniqueData>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var k1 = a.s();
      var v1 = new TechniqueData();
      loadTechniqueData(a, v1);
      v.techniques.set(k1, v1);
    }
  }
  function saveShaderProgramData(a, v) {
    savePipelineLayoutData(a, v.layout);
    // skip, v.pipelineLayout: PipelineLayout
  }

  function loadShaderProgramData(a, v) {
    loadPipelineLayoutData(a, v.layout);
    // skip, v.pipelineLayout: PipelineLayout
  }

  function saveRenderStageData(a, v) {
    a.n(v.descriptorVisibility.size); // Map<number, ShaderStageFlagBit>
    for (var _iterator26 = _createForOfIteratorHelperLoose(v.descriptorVisibility), _step26; !(_step26 = _iterator26()).done;) {
      var _step26$value = _step26.value,
        k1 = _step26$value[0],
        v1 = _step26$value[1];
      a.n(k1);
      a.n(v1);
    }
  }
  function loadRenderStageData(a, v) {
    var sz = 0;
    sz = a.n(); // Map<number, ShaderStageFlagBit>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var k1 = a.n();
      var v1 = a.n();
      v.descriptorVisibility.set(k1, v1);
    }
  }
  function saveRenderPhaseData(a, v) {
    a.s(v.rootSignature);
    a.n(v.shaderPrograms.length); // ShaderProgramData[]
    for (var _iterator27 = _createForOfIteratorHelperLoose(v.shaderPrograms), _step27; !(_step27 = _iterator27()).done;) {
      var v1 = _step27.value;
      saveShaderProgramData(a, v1);
    }
    a.n(v.shaderIndex.size); // Map<string, number>
    for (var _iterator28 = _createForOfIteratorHelperLoose(v.shaderIndex), _step28; !(_step28 = _iterator28()).done;) {
      var _step28$value = _step28.value,
        k1 = _step28$value[0],
        _v8 = _step28$value[1];
      a.s(k1);
      a.n(_v8);
    }
    // skip, v.pipelineLayout: PipelineLayout
  }

  function loadRenderPhaseData(a, v) {
    v.rootSignature = a.s();
    var sz = 0;
    sz = a.n(); // ShaderProgramData[]
    v.shaderPrograms.length = sz;
    for (var i1 = 0; i1 !== sz; ++i1) {
      var v1 = new ShaderProgramData();
      loadShaderProgramData(a, v1);
      v.shaderPrograms[i1] = v1;
    }
    sz = a.n(); // Map<string, number>
    for (var _i4 = 0; _i4 !== sz; ++_i4) {
      var k1 = a.s();
      var _v9 = a.n();
      v.shaderIndex.set(k1, _v9);
    }
    // skip, v.pipelineLayout: PipelineLayout
  }

  function saveLayoutGraphData(a, g) {
    var numVertices = g.nv();
    var numEdges = g.ne();
    a.n(numVertices);
    a.n(numEdges);
    var numStages = 0;
    var numPhases = 0;
    for (var _iterator29 = _createForOfIteratorHelperLoose(g.v()), _step29; !(_step29 = _iterator29()).done;) {
      var v = _step29.value;
      switch (g.w(v)) {
        case LayoutGraphDataValue.RenderStage:
          numStages += 1;
          break;
        case LayoutGraphDataValue.RenderPhase:
          numPhases += 1;
          break;
        default:
          break;
      }
    }
    a.n(numStages);
    a.n(numPhases);
    for (var _iterator30 = _createForOfIteratorHelperLoose(g.v()), _step30; !(_step30 = _iterator30()).done;) {
      var _v10 = _step30.value;
      a.n(g.w(_v10));
      a.n(g.getParent(_v10));
      a.s(g.getName(_v10));
      a.n(g.getUpdate(_v10));
      savePipelineLayoutData(a, g.getLayout(_v10));
      switch (g.w(_v10)) {
        case LayoutGraphDataValue.RenderStage:
          saveRenderStageData(a, g.x[_v10].j);
          break;
        case LayoutGraphDataValue.RenderPhase:
          saveRenderPhaseData(a, g.x[_v10].j);
          break;
        default:
          break;
      }
    }
    a.n(g.valueNames.length); // string[]
    for (var _iterator31 = _createForOfIteratorHelperLoose(g.valueNames), _step31; !(_step31 = _iterator31()).done;) {
      var v1 = _step31.value;
      a.s(v1);
    }
    a.n(g.attributeIndex.size); // Map<string, number>
    for (var _iterator32 = _createForOfIteratorHelperLoose(g.attributeIndex), _step32; !(_step32 = _iterator32()).done;) {
      var _step32$value = _step32.value,
        k1 = _step32$value[0],
        _v11 = _step32$value[1];
      a.s(k1);
      a.n(_v11);
    }
    a.n(g.constantIndex.size); // Map<string, number>
    for (var _iterator33 = _createForOfIteratorHelperLoose(g.constantIndex), _step33; !(_step33 = _iterator33()).done;) {
      var _step33$value = _step33.value,
        _k5 = _step33$value[0],
        _v12 = _step33$value[1];
      a.s(_k5);
      a.n(_v12);
    }
    a.n(g.shaderLayoutIndex.size); // Map<string, number>
    for (var _iterator34 = _createForOfIteratorHelperLoose(g.shaderLayoutIndex), _step34; !(_step34 = _iterator34()).done;) {
      var _step34$value = _step34.value,
        _k6 = _step34$value[0],
        _v13 = _step34$value[1];
      a.s(_k6);
      a.n(_v13);
    }
    a.n(g.effects.size); // Map<string, EffectData>
    for (var _iterator35 = _createForOfIteratorHelperLoose(g.effects), _step35; !(_step35 = _iterator35()).done;) {
      var _step35$value = _step35.value,
        _k7 = _step35$value[0],
        _v14 = _step35$value[1];
      a.s(_k7);
      saveEffectData(a, _v14);
    }
  }
  function loadLayoutGraphData(a, g) {
    var numVertices = a.n();
    var numEdges = a.n();
    var numStages = a.n();
    var numPhases = a.n();
    for (var v = 0; v !== numVertices; ++v) {
      var _id2 = a.n();
      var u = a.n();
      var name = a.s();
      var update = a.n();
      var layout = new PipelineLayoutData();
      loadPipelineLayoutData(a, layout);
      switch (_id2) {
        case LayoutGraphDataValue.RenderStage:
          {
            var _renderStage2 = new RenderStageData();
            loadRenderStageData(a, _renderStage2);
            g.addVertex(LayoutGraphDataValue.RenderStage, _renderStage2, name, update, layout, u);
            break;
          }
        case LayoutGraphDataValue.RenderPhase:
          {
            var _renderPhase2 = new RenderPhaseData();
            loadRenderPhaseData(a, _renderPhase2);
            g.addVertex(LayoutGraphDataValue.RenderPhase, _renderPhase2, name, update, layout, u);
            break;
          }
        default:
          break;
      }
    }
    var sz = 0;
    sz = a.n(); // string[]
    g.valueNames.length = sz;
    for (var i1 = 0; i1 !== sz; ++i1) {
      g.valueNames[i1] = a.s();
    }
    sz = a.n(); // Map<string, number>
    for (var _i5 = 0; _i5 !== sz; ++_i5) {
      var k1 = a.s();
      var v1 = a.n();
      g.attributeIndex.set(k1, v1);
    }
    sz = a.n(); // Map<string, number>
    for (var _i6 = 0; _i6 !== sz; ++_i6) {
      var _k8 = a.s();
      var _v15 = a.n();
      g.constantIndex.set(_k8, _v15);
    }
    sz = a.n(); // Map<string, number>
    for (var _i7 = 0; _i7 !== sz; ++_i7) {
      var _k9 = a.s();
      var _v16 = a.n();
      g.shaderLayoutIndex.set(_k9, _v16);
    }
    sz = a.n(); // Map<string, EffectData>
    for (var _i8 = 0; _i8 !== sz; ++_i8) {
      var _k10 = a.s();
      var _v17 = new EffectData();
      loadEffectData(a, _v17);
      g.effects.set(_k10, _v17);
    }
  }
  _export({
    getLayoutGraphValueName: getLayoutGraphValueName,
    getLayoutGraphDataValueName: getLayoutGraphDataValueName,
    saveDescriptorDB: saveDescriptorDB,
    loadDescriptorDB: loadDescriptorDB,
    saveRenderPhase: saveRenderPhase,
    loadRenderPhase: loadRenderPhase,
    saveLayoutGraph: saveLayoutGraph,
    loadLayoutGraph: loadLayoutGraph,
    saveUniformData: saveUniformData,
    loadUniformData: loadUniformData,
    saveUniformBlockData: saveUniformBlockData,
    loadUniformBlockData: loadUniformBlockData,
    saveDescriptorData: saveDescriptorData,
    loadDescriptorData: loadDescriptorData,
    saveDescriptorBlockData: saveDescriptorBlockData,
    loadDescriptorBlockData: loadDescriptorBlockData,
    saveDescriptorSetLayoutData: saveDescriptorSetLayoutData,
    loadDescriptorSetLayoutData: loadDescriptorSetLayoutData,
    saveDescriptorSetData: saveDescriptorSetData,
    loadDescriptorSetData: loadDescriptorSetData,
    savePipelineLayoutData: savePipelineLayoutData,
    loadPipelineLayoutData: loadPipelineLayoutData,
    saveShaderBindingData: saveShaderBindingData,
    loadShaderBindingData: loadShaderBindingData,
    saveShaderLayoutData: saveShaderLayoutData,
    loadShaderLayoutData: loadShaderLayoutData,
    saveTechniqueData: saveTechniqueData,
    loadTechniqueData: loadTechniqueData,
    saveEffectData: saveEffectData,
    loadEffectData: loadEffectData,
    saveShaderProgramData: saveShaderProgramData,
    loadShaderProgramData: loadShaderProgramData,
    saveRenderStageData: saveRenderStageData,
    loadRenderStageData: loadRenderStageData,
    saveRenderPhaseData: saveRenderPhaseData,
    loadRenderPhaseData: loadRenderPhaseData,
    saveLayoutGraphData: saveLayoutGraphData,
    loadLayoutGraphData: loadLayoutGraphData
  });
  return {
    setters: [function (_graphJs) {
      AdjI = _graphJs.AdjI;
      ED = _graphJs.ED;
      InEI = _graphJs.InEI;
      OutE = _graphJs.OutE;
      OutEI = _graphJs.OutEI;
      findRelative = _graphJs.findRelative;
      getPath = _graphJs.getPath;
    }, function (_gfxIndexJs) {
      DescriptorSetLayoutInfo = _gfxIndexJs.DescriptorSetLayoutInfo;
      ShaderStageFlagBit = _gfxIndexJs.ShaderStageFlagBit;
      Type = _gfxIndexJs.Type;
      UniformBlock = _gfxIndexJs.UniformBlock;
    }, function (_typesJs) {
      DescriptorBlock = _typesJs.DescriptorBlock;
      saveDescriptorBlock = _typesJs.saveDescriptorBlock;
      loadDescriptorBlock = _typesJs.loadDescriptorBlock;
      DescriptorBlockIndex = _typesJs.DescriptorBlockIndex;
      saveDescriptorBlockIndex = _typesJs.saveDescriptorBlockIndex;
      loadDescriptorBlockIndex = _typesJs.loadDescriptorBlockIndex;
      DescriptorTypeOrder = _typesJs.DescriptorTypeOrder;
    }, function (_serializationJs) {
      saveUniformBlock = _serializationJs.saveUniformBlock;
      loadUniformBlock = _serializationJs.loadUniformBlock;
      saveDescriptorSetLayoutInfo = _serializationJs.saveDescriptorSetLayoutInfo;
      loadDescriptorSetLayoutInfo = _serializationJs.loadDescriptorSetLayoutInfo;
    }, function (_coreMemopIndexJs) {
      RecyclePool = _coreMemopIndexJs.RecyclePool;
    }],
    execute: function () {
      _export("DescriptorDB", DescriptorDB = /*#__PURE__*/function () {
        function DescriptorDB() {
          this.blocks = new Map();
        }
        var _proto = DescriptorDB.prototype;
        _proto.reset = function reset() {
          this.blocks.clear();
        };
        return DescriptorDB;
      }());
      _export("RenderPhase", RenderPhase = /*#__PURE__*/function () {
        function RenderPhase() {
          this.shaders = new Set();
        }
        var _proto2 = RenderPhase.prototype;
        _proto2.reset = function reset() {
          this.shaders.clear();
        };
        return RenderPhase;
      }());
      _export("RenderPassType", RenderPassType = {
        SINGLE_RENDER_PASS: 0,
        RENDER_PASS: 1,
        RENDER_SUBPASS: 2
      }); //=================================================================
      // LayoutGraph
      //=================================================================
      // PolymorphicGraph Concept
      _export("LayoutGraphValue", LayoutGraphValue = {
        RenderStage: 0,
        RenderPhase: 1
      });
      //-----------------------------------------------------------------
      // Graph Concept
      _export("LayoutGraphVertex", LayoutGraphVertex = function LayoutGraphVertex(id, object) {
        /** Out edge list */
        this.o = [];
        /** In edge list */
        this.i = [];
        /** Polymorphic object Id */
        this.t = void 0;
        /** Polymorphic object */
        this.j = void 0;
        this.id = id;
        this.object = object;
        this.t = id;
        this.j = object;
      }); //-----------------------------------------------------------------
      // ComponentGraph Concept
      _export("LayoutGraphComponent", LayoutGraphComponent = {
        Name: 0,
        Descriptors: 1
      });
      //-----------------------------------------------------------------
      // LayoutGraph Implementation
      _export("LayoutGraph", LayoutGraph = /*#__PURE__*/function () {
        function LayoutGraph() {
          //-----------------------------------------------------------------
          // Graph
          /** null vertex descriptor */
          this.N = 0xFFFFFFFF;
          this.x = [];
          this._names = [];
          this._descriptors = [];
        }
        var _proto3 = LayoutGraph.prototype;
        // type edge_descriptor = ED;
        //-----------------------------------------------------------------
        // IncidenceGraph
        // type out_edge_iterator = OutEI;
        // type degree_size_type = number;
        _proto3.edge = function edge(u, v) {
          for (var _iterator = _createForOfIteratorHelperLoose(this.x[u].o), _step; !(_step = _iterator()).done;) {
            var oe = _step.value;
            if (v === oe.target) {
              return true;
            }
          }
          return false;
        };
        _proto3.source = function source(e) {
          return e.source;
        };
        _proto3.target = function target(e) {
          return e.target;
        };
        _proto3.oe = function oe(v) {
          return new OutEI(this.x[v].o.values(), v);
        };
        _proto3.od = function od(v) {
          return this.x[v].o.length;
        }
        //-----------------------------------------------------------------
        // BidirectionalGraph
        // type in_edge_iterator = InEI;
        ;
        _proto3.ie = function ie(v) {
          return new InEI(this.x[v].i.values(), v);
        };
        _proto3.id = function id(v) {
          return this.x[v].i.length;
        };
        _proto3.d = function d(v) {
          return this.od(v) + this.id(v);
        }
        //-----------------------------------------------------------------
        // AdjacencyGraph
        // type adjacency_iterator = AdjI;
        ;
        _proto3.adj = function adj(v) {
          return new AdjI(this, this.oe(v));
        }
        //-----------------------------------------------------------------
        // VertexListGraph
        ;
        _proto3.v = function v() {
          return this.x.keys();
        };
        _proto3.nv = function nv() {
          return this.x.length;
        }
        //-----------------------------------------------------------------
        // EdgeListGraph
        ;
        _proto3.ne = function ne() {
          var numEdges = 0;
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.v()), _step2; !(_step2 = _iterator2()).done;) {
            var v = _step2.value;
            numEdges += this.od(v);
          }
          return numEdges;
        }
        //-----------------------------------------------------------------
        // MutableGraph
        ;
        _proto3.clear = function clear() {
          // ComponentGraph
          this._names.length = 0;
          this._descriptors.length = 0;
          // Graph Vertices
          this.x.length = 0;
        };
        _proto3.addVertex = function addVertex(id, object, name, descriptors, u) {
          if (u === void 0) {
            u = 0xFFFFFFFF;
          }
          var vert = new LayoutGraphVertex(id, object);
          var v = this.x.length;
          this.x.push(vert);
          this._names.push(name);
          this._descriptors.push(descriptors);

          // ReferenceGraph
          if (u !== 0xFFFFFFFF) {
            this.addEdge(u, v);
          }
          return v;
        };
        _proto3.addEdge = function addEdge(u, v) {
          // update in/out edge list
          this.x[u].o.push(new OutE(v));
          this.x[v].i.push(new OutE(u));
          return new ED(u, v);
        }
        //-----------------------------------------------------------------
        // NamedGraph
        ;
        _proto3.vertexName = function vertexName(v) {
          return this._names[v];
        }
        //-----------------------------------------------------------------
        // ComponentGraph
        // skip setName, Name is constant in AddressableGraph
        ;
        _proto3.getName = function getName(v) {
          return this._names[v];
        };
        _proto3.getDescriptors = function getDescriptors(v) {
          return this._descriptors[v];
        }
        //-----------------------------------------------------------------
        // PolymorphicGraph
        ;
        _proto3.h = function h(id, v) {
          return this.x[v].t === id;
        };
        _proto3.w = function w(v) {
          return this.x[v].t;
        };
        _proto3.object = function object(v) {
          return this.x[v].j;
        };
        _proto3.value = function value(id, v) {
          if (this.x[v].t === id) {
            return this.x[v].j;
          } else {
            throw Error('value id not match');
          }
        };
        _proto3.visitVertex = function visitVertex(visitor, v) {
          var vert = this.x[v];
          switch (vert.t) {
            case LayoutGraphValue.RenderStage:
              return visitor.renderStage(vert.j);
            case LayoutGraphValue.RenderPhase:
              return visitor.renderPhase(vert.j);
            default:
              throw Error('polymorphic type not found');
          }
        };
        _proto3.j = function j(v) {
          return this.x[v].j;
        }
        //-----------------------------------------------------------------
        // ReferenceGraph
        // type reference_descriptor = ED;
        // type child_iterator = OutEI;
        // type parent_iterator = InEI;
        ;
        _proto3.reference = function reference(u, v) {
          for (var _iterator3 = _createForOfIteratorHelperLoose(this.x[u].o), _step3; !(_step3 = _iterator3()).done;) {
            var oe = _step3.value;
            if (v === oe.target) {
              return true;
            }
          }
          return false;
        };
        _proto3.parent = function parent(e) {
          return e.source;
        };
        _proto3.child = function child(e) {
          return e.target;
        };
        _proto3.children = function children(v) {
          return new OutEI(this.x[v].o.values(), v);
        };
        _proto3.numChildren = function numChildren(v) {
          return this.x[v].o.length;
        };
        _proto3.getParent = function getParent(v) {
          if (v === 0xFFFFFFFF) {
            return 0xFFFFFFFF;
          }
          var list = this.x[v].i;
          if (list.length === 0) {
            return 0xFFFFFFFF;
          } else {
            return list[0].target;
          }
        }
        //-----------------------------------------------------------------
        // MutableReferenceGraph
        ;
        _proto3.addReference = function addReference(u, v) {
          return this.addEdge(u, v);
        }
        //-----------------------------------------------------------------
        // ParentGraph
        ;
        _proto3.locateChild = function locateChild(u, name) {
          if (u === 0xFFFFFFFF) {
            for (var _iterator4 = _createForOfIteratorHelperLoose(this.x.keys()), _step4; !(_step4 = _iterator4()).done;) {
              var v = _step4.value;
              var vert = this.x[v];
              if (vert.i.length === 0 && this._names[v] === name) {
                return v;
              }
            }
            return 0xFFFFFFFF;
          }
          for (var _iterator5 = _createForOfIteratorHelperLoose(this.x[u].o), _step5; !(_step5 = _iterator5()).done;) {
            var oe = _step5.value;
            var child = oe.target;
            if (name === this._names[child]) {
              return child;
            }
          }
          return 0xFFFFFFFF;
        }
        //-----------------------------------------------------------------
        // AddressableGraph
        ;
        _proto3.locate = function locate(absPath) {
          return findRelative(this, 0xFFFFFFFF, absPath);
        };
        _proto3.locateRelative = function locateRelative(path, start) {
          if (start === void 0) {
            start = 0xFFFFFFFF;
          }
          return findRelative(this, start, path);
        };
        _proto3.path = function path(v) {
          return getPath(this, v);
        };
        return LayoutGraph;
      }());
      _export("UniformData", UniformData = /*#__PURE__*/function () {
        function UniformData(uniformID, uniformType, offset) {
          if (uniformID === void 0) {
            uniformID = 0xFFFFFFFF;
          }
          if (uniformType === void 0) {
            uniformType = Type.UNKNOWN;
          }
          if (offset === void 0) {
            offset = 0;
          }
          this.size = 0;
          this.uniformID = uniformID;
          this.uniformType = uniformType;
          this.offset = offset;
        }
        var _proto4 = UniformData.prototype;
        _proto4.reset = function reset(uniformID, uniformType, offset) {
          this.uniformID = uniformID;
          this.uniformType = uniformType;
          this.offset = offset;
          this.size = 0;
        };
        return UniformData;
      }());
      _export("UniformBlockData", UniformBlockData = /*#__PURE__*/function () {
        function UniformBlockData() {
          this.bufferSize = 0;
          this.uniforms = [];
        }
        var _proto5 = UniformBlockData.prototype;
        _proto5.reset = function reset() {
          this.bufferSize = 0;
          this.uniforms.length = 0;
        };
        return UniformBlockData;
      }());
      _export("DescriptorData", DescriptorData = /*#__PURE__*/function () {
        function DescriptorData(descriptorID, type, count) {
          if (descriptorID === void 0) {
            descriptorID = 0;
          }
          if (type === void 0) {
            type = Type.UNKNOWN;
          }
          if (count === void 0) {
            count = 1;
          }
          this.descriptorID = descriptorID;
          this.type = type;
          this.count = count;
        }
        var _proto6 = DescriptorData.prototype;
        _proto6.reset = function reset(descriptorID, type, count) {
          this.descriptorID = descriptorID;
          this.type = type;
          this.count = count;
        };
        return DescriptorData;
      }());
      _export("DescriptorBlockData", DescriptorBlockData = /*#__PURE__*/function () {
        function DescriptorBlockData(type, visibility, capacity) {
          if (type === void 0) {
            type = DescriptorTypeOrder.UNIFORM_BUFFER;
          }
          if (visibility === void 0) {
            visibility = ShaderStageFlagBit.NONE;
          }
          if (capacity === void 0) {
            capacity = 0;
          }
          this.offset = 0;
          this.descriptors = [];
          this.type = type;
          this.visibility = visibility;
          this.capacity = capacity;
        }
        var _proto7 = DescriptorBlockData.prototype;
        _proto7.reset = function reset(type, visibility, capacity) {
          this.type = type;
          this.visibility = visibility;
          this.offset = 0;
          this.capacity = capacity;
          this.descriptors.length = 0;
        };
        return DescriptorBlockData;
      }());
      _export("DescriptorSetLayoutData", DescriptorSetLayoutData = /*#__PURE__*/function () {
        function DescriptorSetLayoutData(slot, capacity, descriptorBlocks, uniformBlocks, bindingMap) {
          if (slot === void 0) {
            slot = 0xFFFFFFFF;
          }
          if (capacity === void 0) {
            capacity = 0;
          }
          if (descriptorBlocks === void 0) {
            descriptorBlocks = [];
          }
          if (uniformBlocks === void 0) {
            uniformBlocks = new Map();
          }
          if (bindingMap === void 0) {
            bindingMap = new Map();
          }
          this.uniformBlockCapacity = 0;
          this.samplerTextureCapacity = 0;
          this.slot = slot;
          this.capacity = capacity;
          this.descriptorBlocks = descriptorBlocks;
          this.uniformBlocks = uniformBlocks;
          this.bindingMap = bindingMap;
        }
        var _proto8 = DescriptorSetLayoutData.prototype;
        _proto8.reset = function reset(slot, capacity) {
          this.slot = slot;
          this.capacity = capacity;
          this.uniformBlockCapacity = 0;
          this.samplerTextureCapacity = 0;
          this.descriptorBlocks.length = 0;
          this.uniformBlocks.clear();
          this.bindingMap.clear();
        };
        return DescriptorSetLayoutData;
      }());
      _export("DescriptorSetData", DescriptorSetData = /*#__PURE__*/function () {
        function DescriptorSetData(descriptorSetLayoutData, descriptorSetLayout, descriptorSet) {
          if (descriptorSetLayoutData === void 0) {
            descriptorSetLayoutData = new DescriptorSetLayoutData();
          }
          if (descriptorSetLayout === void 0) {
            descriptorSetLayout = null;
          }
          if (descriptorSet === void 0) {
            descriptorSet = null;
          }
          this.descriptorSetLayoutInfo = new DescriptorSetLayoutInfo();
          this.descriptorSetLayoutData = descriptorSetLayoutData;
          this.descriptorSetLayout = descriptorSetLayout;
          this.descriptorSet = descriptorSet;
        }
        var _proto9 = DescriptorSetData.prototype;
        _proto9.reset = function reset(descriptorSetLayout, descriptorSet) {
          this.descriptorSetLayoutData.reset(0xFFFFFFFF, 0);
          this.descriptorSetLayoutInfo.reset();
          this.descriptorSetLayout = descriptorSetLayout;
          this.descriptorSet = descriptorSet;
        };
        return DescriptorSetData;
      }());
      _export("PipelineLayoutData", PipelineLayoutData = /*#__PURE__*/function () {
        function PipelineLayoutData() {
          this.descriptorSets = new Map();
        }
        var _proto10 = PipelineLayoutData.prototype;
        _proto10.reset = function reset() {
          this.descriptorSets.clear();
        };
        return PipelineLayoutData;
      }());
      _export("ShaderBindingData", ShaderBindingData = /*#__PURE__*/function () {
        function ShaderBindingData() {
          this.descriptorBindings = new Map();
        }
        var _proto11 = ShaderBindingData.prototype;
        _proto11.reset = function reset() {
          this.descriptorBindings.clear();
        };
        return ShaderBindingData;
      }());
      _export("ShaderLayoutData", ShaderLayoutData = /*#__PURE__*/function () {
        function ShaderLayoutData() {
          this.layoutData = new Map();
          this.bindingData = new Map();
        }
        var _proto12 = ShaderLayoutData.prototype;
        _proto12.reset = function reset() {
          this.layoutData.clear();
          this.bindingData.clear();
        };
        return ShaderLayoutData;
      }());
      _export("TechniqueData", TechniqueData = /*#__PURE__*/function () {
        function TechniqueData() {
          this.passes = [];
        }
        var _proto13 = TechniqueData.prototype;
        _proto13.reset = function reset() {
          this.passes.length = 0;
        };
        return TechniqueData;
      }());
      _export("EffectData", EffectData = /*#__PURE__*/function () {
        function EffectData() {
          this.techniques = new Map();
        }
        var _proto14 = EffectData.prototype;
        _proto14.reset = function reset() {
          this.techniques.clear();
        };
        return EffectData;
      }());
      _export("ShaderProgramData", ShaderProgramData = /*#__PURE__*/function () {
        function ShaderProgramData() {
          this.layout = new PipelineLayoutData();
          /*refcount*/
          this.pipelineLayout = null;
        }
        var _proto15 = ShaderProgramData.prototype;
        _proto15.reset = function reset() {
          this.layout.reset();
          this.pipelineLayout = null;
        };
        return ShaderProgramData;
      }());
      _export("RenderStageData", RenderStageData = /*#__PURE__*/function () {
        function RenderStageData() {
          this.descriptorVisibility = new Map();
        }
        var _proto16 = RenderStageData.prototype;
        _proto16.reset = function reset() {
          this.descriptorVisibility.clear();
        };
        return RenderStageData;
      }());
      _export("RenderPhaseData", RenderPhaseData = /*#__PURE__*/function () {
        function RenderPhaseData() {
          this.rootSignature = '';
          this.shaderPrograms = [];
          this.shaderIndex = new Map();
          /*refcount*/
          this.pipelineLayout = null;
        }
        var _proto17 = RenderPhaseData.prototype;
        _proto17.reset = function reset() {
          this.rootSignature = '';
          this.shaderPrograms.length = 0;
          this.shaderIndex.clear();
          this.pipelineLayout = null;
        };
        return RenderPhaseData;
      }()); //=================================================================
      // LayoutGraphData
      //=================================================================
      // PolymorphicGraph Concept
      _export("LayoutGraphDataValue", LayoutGraphDataValue = {
        RenderStage: 0,
        RenderPhase: 1
      });
      //-----------------------------------------------------------------
      // Graph Concept
      _export("LayoutGraphDataVertex", LayoutGraphDataVertex = function LayoutGraphDataVertex(id, object) {
        /** Out edge list */
        this.o = [];
        /** In edge list */
        this.i = [];
        /** Polymorphic object Id */
        this.t = void 0;
        /** Polymorphic object */
        this.j = void 0;
        this.id = id;
        this.object = object;
        this.t = id;
        this.j = object;
      }); //-----------------------------------------------------------------
      // ComponentGraph Concept
      _export("LayoutGraphDataComponent", LayoutGraphDataComponent = {
        Name: 0,
        Update: 1,
        Layout: 2
      });
      //-----------------------------------------------------------------
      // LayoutGraphData Implementation
      _export("LayoutGraphData", LayoutGraphData = /*#__PURE__*/function () {
        function LayoutGraphData() {
          //-----------------------------------------------------------------
          // Graph
          /** null vertex descriptor */
          this.N = 0xFFFFFFFF;
          this.x = [];
          this._names = [];
          this._updateFrequencies = [];
          this._layouts = [];
          this.valueNames = [];
          this.attributeIndex = new Map();
          this.constantIndex = new Map();
          this.shaderLayoutIndex = new Map();
          this.effects = new Map();
          this.constantMacros = '';
        }
        var _proto18 = LayoutGraphData.prototype;
        // type edge_descriptor = ED;
        //-----------------------------------------------------------------
        // IncidenceGraph
        // type out_edge_iterator = OutEI;
        // type degree_size_type = number;
        _proto18.edge = function edge(u, v) {
          for (var _iterator6 = _createForOfIteratorHelperLoose(this.x[u].o), _step6; !(_step6 = _iterator6()).done;) {
            var oe = _step6.value;
            if (v === oe.target) {
              return true;
            }
          }
          return false;
        };
        _proto18.source = function source(e) {
          return e.source;
        };
        _proto18.target = function target(e) {
          return e.target;
        };
        _proto18.oe = function oe(v) {
          return new OutEI(this.x[v].o.values(), v);
        };
        _proto18.od = function od(v) {
          return this.x[v].o.length;
        }
        //-----------------------------------------------------------------
        // BidirectionalGraph
        // type in_edge_iterator = InEI;
        ;
        _proto18.ie = function ie(v) {
          return new InEI(this.x[v].i.values(), v);
        };
        _proto18.id = function id(v) {
          return this.x[v].i.length;
        };
        _proto18.d = function d(v) {
          return this.od(v) + this.id(v);
        }
        //-----------------------------------------------------------------
        // AdjacencyGraph
        // type adjacency_iterator = AdjI;
        ;
        _proto18.adj = function adj(v) {
          return new AdjI(this, this.oe(v));
        }
        //-----------------------------------------------------------------
        // VertexListGraph
        ;
        _proto18.v = function v() {
          return this.x.keys();
        };
        _proto18.nv = function nv() {
          return this.x.length;
        }
        //-----------------------------------------------------------------
        // EdgeListGraph
        ;
        _proto18.ne = function ne() {
          var numEdges = 0;
          for (var _iterator7 = _createForOfIteratorHelperLoose(this.v()), _step7; !(_step7 = _iterator7()).done;) {
            var v = _step7.value;
            numEdges += this.od(v);
          }
          return numEdges;
        }
        //-----------------------------------------------------------------
        // MutableGraph
        ;
        _proto18.clear = function clear() {
          // Members
          this.valueNames.length = 0;
          this.attributeIndex.clear();
          this.constantIndex.clear();
          this.shaderLayoutIndex.clear();
          this.effects.clear();
          this.constantMacros = '';
          // ComponentGraph
          this._names.length = 0;
          this._updateFrequencies.length = 0;
          this._layouts.length = 0;
          // Graph Vertices
          this.x.length = 0;
        };
        _proto18.addVertex = function addVertex(id, object, name, update, layout, u) {
          if (u === void 0) {
            u = 0xFFFFFFFF;
          }
          var vert = new LayoutGraphDataVertex(id, object);
          var v = this.x.length;
          this.x.push(vert);
          this._names.push(name);
          this._updateFrequencies.push(update);
          this._layouts.push(layout);

          // ReferenceGraph
          if (u !== 0xFFFFFFFF) {
            this.addEdge(u, v);
          }
          return v;
        };
        _proto18.addEdge = function addEdge(u, v) {
          // update in/out edge list
          this.x[u].o.push(new OutE(v));
          this.x[v].i.push(new OutE(u));
          return new ED(u, v);
        }
        //-----------------------------------------------------------------
        // NamedGraph
        ;
        _proto18.vertexName = function vertexName(v) {
          return this._names[v];
        }
        //-----------------------------------------------------------------
        // ComponentGraph
        // skip setName, Name is constant in AddressableGraph
        ;
        _proto18.getName = function getName(v) {
          return this._names[v];
        };
        _proto18.getUpdate = function getUpdate(v) {
          return this._updateFrequencies[v];
        };
        _proto18.setUpdate = function setUpdate(v, value) {
          this._updateFrequencies[v] = value;
        };
        _proto18.getLayout = function getLayout(v) {
          return this._layouts[v];
        }
        //-----------------------------------------------------------------
        // PolymorphicGraph
        ;
        _proto18.h = function h(id, v) {
          return this.x[v].t === id;
        };
        _proto18.w = function w(v) {
          return this.x[v].t;
        };
        _proto18.object = function object(v) {
          return this.x[v].j;
        };
        _proto18.value = function value(id, v) {
          if (this.x[v].t === id) {
            return this.x[v].j;
          } else {
            throw Error('value id not match');
          }
        };
        _proto18.visitVertex = function visitVertex(visitor, v) {
          var vert = this.x[v];
          switch (vert.t) {
            case LayoutGraphDataValue.RenderStage:
              return visitor.renderStage(vert.j);
            case LayoutGraphDataValue.RenderPhase:
              return visitor.renderPhase(vert.j);
            default:
              throw Error('polymorphic type not found');
          }
        };
        _proto18.j = function j(v) {
          return this.x[v].j;
        }
        //-----------------------------------------------------------------
        // ReferenceGraph
        // type reference_descriptor = ED;
        // type child_iterator = OutEI;
        // type parent_iterator = InEI;
        ;
        _proto18.reference = function reference(u, v) {
          for (var _iterator8 = _createForOfIteratorHelperLoose(this.x[u].o), _step8; !(_step8 = _iterator8()).done;) {
            var oe = _step8.value;
            if (v === oe.target) {
              return true;
            }
          }
          return false;
        };
        _proto18.parent = function parent(e) {
          return e.source;
        };
        _proto18.child = function child(e) {
          return e.target;
        };
        _proto18.children = function children(v) {
          return new OutEI(this.x[v].o.values(), v);
        };
        _proto18.numChildren = function numChildren(v) {
          return this.x[v].o.length;
        };
        _proto18.getParent = function getParent(v) {
          if (v === 0xFFFFFFFF) {
            return 0xFFFFFFFF;
          }
          var list = this.x[v].i;
          if (list.length === 0) {
            return 0xFFFFFFFF;
          } else {
            return list[0].target;
          }
        }
        //-----------------------------------------------------------------
        // MutableReferenceGraph
        ;
        _proto18.addReference = function addReference(u, v) {
          return this.addEdge(u, v);
        }
        //-----------------------------------------------------------------
        // ParentGraph
        ;
        _proto18.locateChild = function locateChild(u, name) {
          if (u === 0xFFFFFFFF) {
            for (var _iterator9 = _createForOfIteratorHelperLoose(this.x.keys()), _step9; !(_step9 = _iterator9()).done;) {
              var v = _step9.value;
              var vert = this.x[v];
              if (vert.i.length === 0 && this._names[v] === name) {
                return v;
              }
            }
            return 0xFFFFFFFF;
          }
          for (var _iterator10 = _createForOfIteratorHelperLoose(this.x[u].o), _step10; !(_step10 = _iterator10()).done;) {
            var oe = _step10.value;
            var child = oe.target;
            if (name === this._names[child]) {
              return child;
            }
          }
          return 0xFFFFFFFF;
        }
        //-----------------------------------------------------------------
        // AddressableGraph
        ;
        _proto18.locate = function locate(absPath) {
          return findRelative(this, 0xFFFFFFFF, absPath);
        };
        _proto18.locateRelative = function locateRelative(path, start) {
          if (start === void 0) {
            start = 0xFFFFFFFF;
          }
          return findRelative(this, start, path);
        };
        _proto18.path = function path(v) {
          return getPath(this, v);
        };
        return LayoutGraphData;
      }());
      _export("LayoutGraphObjectPool", LayoutGraphObjectPool = /*#__PURE__*/function () {
        function LayoutGraphObjectPool(renderCommon) {
          this.renderCommon = void 0;
          this.dd = createPool(DescriptorDB);
          this.rp = createPool(RenderPhase);
          this.lg = createPool(LayoutGraph);
          this.ud = createPool(UniformData);
          this.ubd = createPool(UniformBlockData);
          this.dd1 = createPool(DescriptorData);
          this.dbd = createPool(DescriptorBlockData);
          this.dsld = createPool(DescriptorSetLayoutData);
          this.dsd = createPool(DescriptorSetData);
          this.pld = createPool(PipelineLayoutData);
          this.sbd = createPool(ShaderBindingData);
          this.sld = createPool(ShaderLayoutData);
          this.td = createPool(TechniqueData);
          this.ed = createPool(EffectData);
          this.spd = createPool(ShaderProgramData);
          this.rsd = createPool(RenderStageData);
          this.rpd = createPool(RenderPhaseData);
          this.lgd = createPool(LayoutGraphData);
          this.renderCommon = renderCommon;
        }
        var _proto19 = LayoutGraphObjectPool.prototype;
        _proto19.reset = function reset() {
          this.dd.reset(); // DescriptorDB
          this.rp.reset(); // RenderPhase
          this.lg.reset(); // LayoutGraph
          this.ud.reset(); // UniformData
          this.ubd.reset(); // UniformBlockData
          this.dd1.reset(); // DescriptorData
          this.dbd.reset(); // DescriptorBlockData
          this.dsld.reset(); // DescriptorSetLayoutData
          this.dsd.reset(); // DescriptorSetData
          this.pld.reset(); // PipelineLayoutData
          this.sbd.reset(); // ShaderBindingData
          this.sld.reset(); // ShaderLayoutData
          this.td.reset(); // TechniqueData
          this.ed.reset(); // EffectData
          this.spd.reset(); // ShaderProgramData
          this.rsd.reset(); // RenderStageData
          this.rpd.reset(); // RenderPhaseData
          this.lgd.reset(); // LayoutGraphData
        };
        _proto19.createDescriptorDB = function createDescriptorDB() {
          var v = this.dd.add(); // DescriptorDB
          v.reset();
          return v;
        };
        _proto19.createRenderPhase = function createRenderPhase() {
          var v = this.rp.add(); // RenderPhase
          v.reset();
          return v;
        };
        _proto19.createLayoutGraph = function createLayoutGraph() {
          var v = this.lg.add(); // LayoutGraph
          v.clear();
          return v;
        };
        _proto19.createUniformData = function createUniformData(uniformID, uniformType, offset) {
          if (uniformID === void 0) {
            uniformID = 0xFFFFFFFF;
          }
          if (uniformType === void 0) {
            uniformType = Type.UNKNOWN;
          }
          if (offset === void 0) {
            offset = 0;
          }
          var v = this.ud.add(); // UniformData
          v.reset(uniformID, uniformType, offset);
          return v;
        };
        _proto19.createUniformBlockData = function createUniformBlockData() {
          var v = this.ubd.add(); // UniformBlockData
          v.reset();
          return v;
        };
        _proto19.createDescriptorData = function createDescriptorData(descriptorID, type, count) {
          if (descriptorID === void 0) {
            descriptorID = 0;
          }
          if (type === void 0) {
            type = Type.UNKNOWN;
          }
          if (count === void 0) {
            count = 1;
          }
          var v = this.dd1.add(); // DescriptorData
          v.reset(descriptorID, type, count);
          return v;
        };
        _proto19.createDescriptorBlockData = function createDescriptorBlockData(type, visibility, capacity) {
          if (type === void 0) {
            type = DescriptorTypeOrder.UNIFORM_BUFFER;
          }
          if (visibility === void 0) {
            visibility = ShaderStageFlagBit.NONE;
          }
          if (capacity === void 0) {
            capacity = 0;
          }
          var v = this.dbd.add(); // DescriptorBlockData
          v.reset(type, visibility, capacity);
          return v;
        };
        _proto19.createDescriptorSetLayoutData = function createDescriptorSetLayoutData(slot, capacity) {
          if (slot === void 0) {
            slot = 0xFFFFFFFF;
          }
          if (capacity === void 0) {
            capacity = 0;
          }
          var v = this.dsld.add(); // DescriptorSetLayoutData
          v.reset(slot, capacity);
          return v;
        };
        _proto19.createDescriptorSetData = function createDescriptorSetData(descriptorSetLayout, descriptorSet) {
          if (descriptorSetLayout === void 0) {
            descriptorSetLayout = null;
          }
          if (descriptorSet === void 0) {
            descriptorSet = null;
          }
          var v = this.dsd.add(); // DescriptorSetData
          v.reset(descriptorSetLayout, descriptorSet);
          return v;
        };
        _proto19.createPipelineLayoutData = function createPipelineLayoutData() {
          var v = this.pld.add(); // PipelineLayoutData
          v.reset();
          return v;
        };
        _proto19.createShaderBindingData = function createShaderBindingData() {
          var v = this.sbd.add(); // ShaderBindingData
          v.reset();
          return v;
        };
        _proto19.createShaderLayoutData = function createShaderLayoutData() {
          var v = this.sld.add(); // ShaderLayoutData
          v.reset();
          return v;
        };
        _proto19.createTechniqueData = function createTechniqueData() {
          var v = this.td.add(); // TechniqueData
          v.reset();
          return v;
        };
        _proto19.createEffectData = function createEffectData() {
          var v = this.ed.add(); // EffectData
          v.reset();
          return v;
        };
        _proto19.createShaderProgramData = function createShaderProgramData() {
          var v = this.spd.add(); // ShaderProgramData
          v.reset();
          return v;
        };
        _proto19.createRenderStageData = function createRenderStageData() {
          var v = this.rsd.add(); // RenderStageData
          v.reset();
          return v;
        };
        _proto19.createRenderPhaseData = function createRenderPhaseData() {
          var v = this.rpd.add(); // RenderPhaseData
          v.reset();
          return v;
        };
        _proto19.createLayoutGraphData = function createLayoutGraphData() {
          var v = this.lgd.add(); // LayoutGraphData
          v.clear();
          return v;
        };
        return LayoutGraphObjectPool;
      }());
    }
  };
});