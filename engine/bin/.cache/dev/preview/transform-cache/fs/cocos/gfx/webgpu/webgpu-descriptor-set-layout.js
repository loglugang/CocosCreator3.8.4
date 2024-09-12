System.register("q-bundled:///fs/cocos/gfx/webgpu/webgpu-descriptor-set-layout.js", ["../base/descriptor-set-layout.js", "./webgpu-commands.js", "../base/define.js", "./define.js"], function (_export, _context) {
  "use strict";

  var DescriptorSetLayout, GFXStageToWebGPUStage, GFXDescTypeToGPUBufferDescType, GFXSamplerToGPUSamplerDescType, SEPARATE_SAMPLER_BINDING_OFFSET, TextureSampleTypeTrait, DESCRIPTOR_DYNAMIC_TYPE, Format, DescriptorType, DescUpdateFrequency, WebGPUDeviceManager, isBound, WebGPUDescriptorSetLayout;
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); } /*
                                                                                                                                                                                                            Copyright (c) 2024 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                                           
                                                                                                                                                                                                            https://www.cocos.com/
                                                                                                                                                                                                           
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
                                                                                                                                                                                                           */
  function FormatToWGPUFormatType(format) {
    if (format === Format.DEPTH_STENCIL) {
      return 'unfilterable-float';
    }
    return TextureSampleTypeTrait(format);
  }
  _export("FormatToWGPUFormatType", FormatToWGPUFormatType);
  return {
    setters: [function (_baseDescriptorSetLayoutJs) {
      DescriptorSetLayout = _baseDescriptorSetLayoutJs.DescriptorSetLayout;
    }, function (_webgpuCommandsJs) {
      GFXStageToWebGPUStage = _webgpuCommandsJs.GFXStageToWebGPUStage;
      GFXDescTypeToGPUBufferDescType = _webgpuCommandsJs.GFXDescTypeToGPUBufferDescType;
      GFXSamplerToGPUSamplerDescType = _webgpuCommandsJs.GFXSamplerToGPUSamplerDescType;
      SEPARATE_SAMPLER_BINDING_OFFSET = _webgpuCommandsJs.SEPARATE_SAMPLER_BINDING_OFFSET;
      TextureSampleTypeTrait = _webgpuCommandsJs.TextureSampleTypeTrait;
    }, function (_baseDefineJs) {
      DESCRIPTOR_DYNAMIC_TYPE = _baseDefineJs.DESCRIPTOR_DYNAMIC_TYPE;
      Format = _baseDefineJs.Format;
      DescriptorType = _baseDefineJs.DescriptorType;
    }, function (_defineJs) {
      DescUpdateFrequency = _defineJs.DescUpdateFrequency;
      WebGPUDeviceManager = _defineJs.WebGPUDeviceManager;
      isBound = _defineJs.isBound;
    }],
    execute: function () {
      _export("WebGPUDescriptorSetLayout", WebGPUDescriptorSetLayout = /*#__PURE__*/function (_DescriptorSetLayout) {
        _inheritsLoose(WebGPUDescriptorSetLayout, _DescriptorSetLayout);
        function WebGPUDescriptorSetLayout() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _DescriptorSetLayout.call.apply(_DescriptorSetLayout, [this].concat(args)) || this;
          _this._gpuDescriptorSetLayout = null;
          _this._bindGrpLayoutEntries = new Map();
          _this._hasChange = false;
          _this._currBinds = [];
          _this._prepareEntries = [];
          _this.buffers = new Map();
          _this.textures = new Map();
          _this.samplers = new Map();
          _this.references = [];
          return _this;
        }
        var _proto = WebGPUDescriptorSetLayout.prototype;
        _proto.resetChanged = function resetChanged() {
          this._hasChange = false;
        };
        _proto.initialize = function initialize(info) {
          Array.prototype.push.apply(this._bindings, info.bindings);
          var descriptorCount = 0;
          var maxBinding = -1;
          var flattenedIndices = [];
          var bindingSize = this._bindings.length;
          for (var i = 0; i < bindingSize; i++) {
            var binding = this._bindings[i];
            flattenedIndices.push(descriptorCount);
            descriptorCount += binding.count;
            if (binding.binding > maxBinding) maxBinding = binding.binding;
          }
          this._bindingIndices = Array(maxBinding + 1).fill(-1);
          var descriptorIndices = this._descriptorIndices = Array(maxBinding + 1).fill(-1);
          for (var _i = 0; _i < bindingSize; _i++) {
            var _binding = this._bindings[_i];
            this._bindingIndices[_binding.binding] = _i;
            descriptorIndices[_binding.binding] = flattenedIndices[_i];
          }
          var dynamicBindings = [];
          for (var _i2 = 0; _i2 < bindingSize; _i2++) {
            var _binding2 = this._bindings[_i2];
            if (_binding2.descriptorType & DESCRIPTOR_DYNAMIC_TYPE) {
              for (var j = 0; j < _binding2.count; j++) {
                dynamicBindings.push(_binding2.binding);
              }
            }
          }
          this._gpuDescriptorSetLayout = {
            bindings: this._bindings,
            dynamicBindings: dynamicBindings,
            descriptorIndices: descriptorIndices,
            descriptorCount: descriptorCount,
            bindGroupLayout: null
          };
        }

        // In order to avoid binding exceeding the number specified by webgpu,
        // gpulayout changes dynamically instead of binding everything at once.
        ;
        _proto.updateBindGroupLayout = function updateBindGroupLayout(binding, buffer, texture, sampler) {
          var bindIdx = binding.binding;
          var visibility = GFXStageToWebGPUStage(binding.stageFlags);
          var entries = this._bindGrpLayoutEntries;
          var wgpuDeviceInst = WebGPUDeviceManager.instance;
          if (sampler) {
            bindIdx += SEPARATE_SAMPLER_BINDING_OFFSET;
          }
          var currEntry = {};
          currEntry.binding = bindIdx;
          currEntry.visibility = visibility;
          if (buffer) {
            currEntry.buffer = {
              type: GFXDescTypeToGPUBufferDescType(binding.descriptorType)
            };
            currEntry.buffer.hasDynamicOffset = !!(binding.descriptorType & (DescriptorType.DYNAMIC_STORAGE_BUFFER | DescriptorType.DYNAMIC_UNIFORM_BUFFER));
            entries.set(bindIdx, currEntry);
          }
          if (texture) {
            var targetTex = texture;
            currEntry.texture = {
              sampleType: FormatToWGPUFormatType(texture.format),
              viewDimension: targetTex.gpuTexture.gpuTarget,
              multisampled: Number(targetTex.gpuTexture.samples) > 1
            };
            // const defaultTexture = wgpuDeviceInst.getDefaultDescResources(currEntry, targetTex.gpuTexture) as WebGPUTexture;
            // this.textures.set(bindIdx, defaultTexture);
            entries.set(bindIdx, currEntry);
          }
          if (sampler) {
            var currTex = entries.get(bindIdx - SEPARATE_SAMPLER_BINDING_OFFSET);
            var isUnFilter = currTex.texture.sampleType === 'unfilterable-float';
            currEntry.sampler = {
              type: isUnFilter ? 'non-filtering' : GFXSamplerToGPUSamplerDescType(sampler.info)
            };
            // const defaultSampler = wgpuDeviceInst.getDefaultDescResources(currEntry, sampler.gpuSampler) as WebGPUSampler;
            // this.samplers.set(bindIdx, defaultSampler);
            entries.set(bindIdx, currEntry);
          }
        };
        _proto.removeRef = function removeRef(ref) {
          var index = this.references.indexOf(ref);
          if (index !== -1) {
            this.references.splice(index, 1);
          }
          if (this.references.length === 0) {
            this.clear();
          }
        };
        _proto.addRef = function addRef(ref) {
          if (!this.references.includes(ref)) {
            this.references.push(ref);
          }
        };
        _proto.resetGroupLayout = function resetGroupLayout() {
          var _this$_gpuDescriptorS;
          if ((_this$_gpuDescriptorS = this._gpuDescriptorSetLayout) !== null && _this$_gpuDescriptorS !== void 0 && _this$_gpuDescriptorS.bindGroupLayout) {
            this._gpuDescriptorSetLayout.bindGroupLayout = null;
            this._hasChange = true;
          }
        };
        _proto.prepare = function prepare(frequency, binds, vertBinds, fragBinds) {
          var _this2 = this;
          if (vertBinds === void 0) {
            vertBinds = [];
          }
          if (fragBinds === void 0) {
            fragBinds = [];
          }
          if (isBound(binds, this._currBinds) && frequency !== DescUpdateFrequency.LOW && binds.length === this._prepareEntries.length) return;
          this._currBinds = binds;
          if (frequency !== DescUpdateFrequency.LOW) {
            this._prepareEntries.length = 0;
            binds.forEach(function (bind) {
              var currGrpEntryLayout = _this2._bindGrpLayoutEntries.get(bind < 0 ? 0 : bind);
              if (!currGrpEntryLayout && bind < 0) {
                currGrpEntryLayout = Array.from(_this2._bindGrpLayoutEntries.values())[0];
              }
              if (vertBinds.includes(currGrpEntryLayout.binding) && !(currGrpEntryLayout.visibility & GPUShaderStage.VERTEX)) {
                currGrpEntryLayout.visibility |= GPUShaderStage.VERTEX;
              } else if (!vertBinds.includes(currGrpEntryLayout.binding) && currGrpEntryLayout.visibility & GPUShaderStage.VERTEX) {
                currGrpEntryLayout.visibility ^= GPUShaderStage.VERTEX;
              }
              if (fragBinds.includes(currGrpEntryLayout.binding) && !(currGrpEntryLayout.visibility & GPUShaderStage.FRAGMENT)) {
                currGrpEntryLayout.visibility |= GPUShaderStage.FRAGMENT;
              } else if (!fragBinds.includes(currGrpEntryLayout.binding) && currGrpEntryLayout.visibility & GPUShaderStage.FRAGMENT) {
                currGrpEntryLayout.visibility ^= GPUShaderStage.FRAGMENT;
              }
              _this2._prepareEntries.push(currGrpEntryLayout);
            });
          } else {
            this._prepareEntries = Array.from(this._bindGrpLayoutEntries.values());
          }
          this._hasChange = true;
          var nativeDevice = WebGPUDeviceManager.instance.nativeDevice;
          var bindGrpLayout = nativeDevice === null || nativeDevice === void 0 ? void 0 : nativeDevice.createBindGroupLayout({
            entries: this._prepareEntries
          });
          this._gpuDescriptorSetLayout.bindGroupLayout = bindGrpLayout;
        };
        _proto.clear = function clear() {
          this.buffers.clear();
          this.textures.clear();
          this.samplers.clear();
          this._bindGrpLayoutEntries.clear();
        };
        _proto.destroy = function destroy() {
          this._bindings.length = 0;
          this.clear();
          this._gpuDescriptorSetLayout = null;
        };
        _createClass(WebGPUDescriptorSetLayout, [{
          key: "gpuDescriptorSetLayout",
          get: function get() {
            return this._gpuDescriptorSetLayout;
          }
        }, {
          key: "currBinds",
          get: function get() {
            return this._currBinds;
          }
        }, {
          key: "prepareEntries",
          get: function get() {
            return this._prepareEntries;
          }
        }, {
          key: "bindGrpLayoutEntries",
          get: function get() {
            return this._bindGrpLayoutEntries;
          }
        }, {
          key: "hasChanged",
          get: function get() {
            return this._hasChange;
          }
        }]);
        return WebGPUDescriptorSetLayout;
      }(DescriptorSetLayout));
    }
  };
});