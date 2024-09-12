System.register("q-bundled:///fs/cocos/gfx/webgpu/webgpu-descriptor-set.js", ["../base/descriptor-set.js", "./webgpu-buffer.js", "./webgpu-sampler.js", "./webgpu-texture.js", "./webgpu-descriptor-set-layout.js", "../base/define.js", "./define.js", "./webgpu-commands.js"], function (_export, _context) {
  "use strict";

  var DescriptorSet, WebGPUBuffer, WebGPUSampler, WebGPUTexture, FormatToWGPUFormatType, DESCRIPTOR_BUFFER_TYPE, DESCRIPTOR_SAMPLER_TYPE, DescriptorType, Filter, DescUpdateFrequency, WebGPUDeviceManager, isBound, SEPARATE_SAMPLER_BINDING_OFFSET, WebGPUDescriptorSet;
  function _createForOfIteratorHelperLoose(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (it) return (it = it.call(o)).next.bind(it); if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; return function () { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
  function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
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
  return {
    setters: [function (_baseDescriptorSetJs) {
      DescriptorSet = _baseDescriptorSetJs.DescriptorSet;
    }, function (_webgpuBufferJs) {
      WebGPUBuffer = _webgpuBufferJs.WebGPUBuffer;
    }, function (_webgpuSamplerJs) {
      WebGPUSampler = _webgpuSamplerJs.WebGPUSampler;
    }, function (_webgpuTextureJs) {
      WebGPUTexture = _webgpuTextureJs.WebGPUTexture;
    }, function (_webgpuDescriptorSetLayoutJs) {
      FormatToWGPUFormatType = _webgpuDescriptorSetLayoutJs.FormatToWGPUFormatType;
    }, function (_baseDefineJs) {
      DESCRIPTOR_BUFFER_TYPE = _baseDefineJs.DESCRIPTOR_BUFFER_TYPE;
      DESCRIPTOR_SAMPLER_TYPE = _baseDefineJs.DESCRIPTOR_SAMPLER_TYPE;
      DescriptorType = _baseDefineJs.DescriptorType;
      Filter = _baseDefineJs.Filter;
    }, function (_defineJs) {
      DescUpdateFrequency = _defineJs.DescUpdateFrequency;
      WebGPUDeviceManager = _defineJs.WebGPUDeviceManager;
      isBound = _defineJs.isBound;
    }, function (_webgpuCommandsJs) {
      SEPARATE_SAMPLER_BINDING_OFFSET = _webgpuCommandsJs.SEPARATE_SAMPLER_BINDING_OFFSET;
    }],
    execute: function () {
      _export("WebGPUDescriptorSet", WebGPUDescriptorSet = /*#__PURE__*/function (_DescriptorSet) {
        _inheritsLoose(WebGPUDescriptorSet, _DescriptorSet);
        function WebGPUDescriptorSet() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _DescriptorSet.call.apply(_DescriptorSet, [this].concat(args)) || this;
          _this._gpuDescriptorSet = null;
          _this._bindGroupEntries = new Map();
          _this._prepareEntries = [];
          _this._currBinds = [];
          _this._needUpdate = false;
          _this._prepareDynOffsets = [];
          _this._dynamicOffsets = [];
          _this._dynamicOffsetNum = 0;
          return _this;
        }
        var _proto = WebGPUDescriptorSet.prototype;
        _proto.initialize = function initialize(info) {
          var layout = this._layout = info.layout;
          layout.addRef(this);
          var _ref = layout.gpuDescriptorSetLayout,
            bindings = _ref.bindings,
            descriptorIndices = _ref.descriptorIndices,
            descriptorCount = _ref.descriptorCount;
          this._buffers = Array(descriptorCount).fill(null);
          this._textures = Array(descriptorCount).fill(null);
          this._samplers = Array(descriptorCount).fill(null);
          var gpuDescriptors = [];
          var bindGroup = null;
          var bindGroupLayout = null;
          this._gpuDescriptorSet = {
            gpuDescriptors: gpuDescriptors,
            descriptorIndices: descriptorIndices,
            bindGroup: bindGroup,
            bindGroupLayout: bindGroupLayout
          };
          var bindingSize = bindings.length;
          for (var i = 0; i < bindingSize; ++i) {
            var binding = bindings[i];
            var bindCount = binding.count;
            for (var j = 0; j < bindCount; j++) {
              gpuDescriptors.push({
                type: binding.descriptorType,
                gpuBuffer: null,
                gpuTexture: null,
                gpuSampler: null
              });
            }
          }
        };
        _proto.destroy = function destroy() {
          var layout = this._layout; // .removeRef(this);
          layout.removeRef(this);
          this._layout = null;
          this._gpuDescriptorSet = null;
          this._buffers.length = 0;
          this._textures.length = 0;
          this._samplers.length = 0;
          this._bindGroupEntries.clear();
        };
        _proto._bindBufferEntry = function _bindBufferEntry(bind, buffer) {
          var destBind = this._gpuDescriptorSet.gpuDescriptors[bind.binding];
          if (destBind) {
            destBind.gpuBuffer = buffer.gpuBuffer;
          }
          var layout = this._layout;
          var nativeBuffer = buffer.gpuBuffer.gpuBuffer;
          var bindGrpEntry = {
            binding: bind.binding,
            resource: {
              buffer: nativeBuffer,
              offset: buffer.gpuBuffer.gpuOffset,
              size: buffer.gpuBuffer.size
            }
          };
          layout.updateBindGroupLayout(bind, buffer, null, null);
          this._bindGroupEntries.set(bindGrpEntry.binding, bindGrpEntry);
          buffer.resetChange();
        };
        _proto._bindTextureEntry = function _bindTextureEntry(bind, texture) {
          this._gpuDescriptorSet.gpuDescriptors[bind.binding].gpuTexture = texture.gpuTexture;
          var layout = this._layout;
          var nativeTexView = texture.getNativeTextureView();
          var bindGrpEntry = {
            binding: bind.binding,
            resource: nativeTexView
          };
          layout.updateBindGroupLayout(bind, null, texture, null);
          this._bindGroupEntries.set(bindGrpEntry.binding, bindGrpEntry);
          texture.resetChange();
        };
        _proto._bindSamplerEntry = function _bindSamplerEntry(bind, sampler) {
          var samplerIdx = bind.binding + SEPARATE_SAMPLER_BINDING_OFFSET;
          this._gpuDescriptorSet.gpuDescriptors[bind.binding].gpuSampler = sampler.gpuSampler;
          var layout = this._layout;
          var currTexture = this._textures[bind.binding];
          var levelCount = currTexture.levelCount;
          var texFormat = currTexture.format;
          var isUnFilter = FormatToWGPUFormatType(texFormat) === 'unfilterable-float';
          if (isUnFilter) {
            sampler.gpuSampler.minFilter = Filter.POINT;
            sampler.gpuSampler.magFilter = Filter.POINT;
            sampler.gpuSampler.mipFilter = Filter.POINT;
          }
          var currGPUSampler = sampler.createGPUSampler(levelCount);
          var bindSamplerGrpEntry = {
            binding: samplerIdx,
            resource: currGPUSampler
          };
          layout.updateBindGroupLayout(bind, null, null, sampler);
          this._bindGroupEntries.set(samplerIdx, bindSamplerGrpEntry);
          sampler.resetChange();
        };
        _proto._bindResourceEntry = function _bindResourceEntry(bind, resource) {
          var gpuSetLayout = this.layout;
          var binding = gpuSetLayout.bindings[bind];
          if (resource instanceof WebGPUBuffer) {
            this._bindBufferEntry(binding, resource);
          } else if (resource instanceof WebGPUTexture) {
            this._bindTextureEntry(binding, resource);
          } else if (resource instanceof WebGPUSampler) {
            this._bindSamplerEntry(binding, resource);
          }
        };
        _proto._applyBindGroup = function _applyBindGroup() {
          if (this._isDirty && this._gpuDescriptorSet) {
            var layout = this._layout;
            this._bindGroupEntries.clear();
            this._dynamicOffsets.length = 0;
            var descriptors = this._gpuDescriptorSet.gpuDescriptors;
            var descCount = descriptors.length;
            for (var i = 0; i < descCount; ++i) {
              var binding = layout.gpuDescriptorSetLayout.bindings[i];
              var bindIdx = binding.binding;
              // const isNeedBind = this._isNeedBindFromLayout(bindIdx);
              if (descriptors[i].type & DESCRIPTOR_BUFFER_TYPE) {
                var buffer = this._buffers[i];
                if (buffer) {
                  this._bindBufferEntry(binding, buffer);
                  if (descriptors[i].type & (DescriptorType.DYNAMIC_STORAGE_BUFFER | DescriptorType.DYNAMIC_UNIFORM_BUFFER)) {
                    this._dynamicOffsets.push(bindIdx);
                  }
                }
              } else if (descriptors[i].type & DESCRIPTOR_SAMPLER_TYPE) {
                // texture
                var currTex = this._textures[i];
                if (currTex) {
                  this._bindTextureEntry(binding, currTex);
                }
                // sampler
                var currSampler = this._samplers[i];
                if (currSampler) {
                  this._bindSamplerEntry(binding, currSampler);
                }
              }
            }
            this._isDirty = false;
            this._needUpdate = true;
          }
        };
        _proto._resetPrepareDynOffsets = function _resetPrepareDynOffsets() {
          this._prepareDynOffsets.length = 0;
          this._dynamicOffsetNum = 0;
        };
        _proto._hasIncludeDynamic = function _hasIncludeDynamic() {
          if (!this._dynamicOffsets.length) {
            this._resetPrepareDynOffsets();
            return true;
          }
          for (var _iterator = _createForOfIteratorHelperLoose(this._prepareEntries), _step; !(_step = _iterator()).done;) {
            var entry = _step.value;
            if (this._dynamicOffsets.includes(entry.binding) && !this._prepareDynOffsets.includes(entry.binding)) {
              return false;
            }
          }
          return true;
        };
        _proto._hasResourceChange = function _hasResourceChange(bind, resource) {
          if (resource && resource.hasChange) {
            this._bindResourceEntry(bind, resource);
            return true;
          }
          return false;
        };
        _proto._isResourceChange = function _isResourceChange(binds) {
          var _this2 = this;
          return binds.every(function (bind) {
            var resource = _this2._buffers[bind] || _this2._textures[bind] || _this2._samplers[bind];
            return !_this2._hasResourceChange(bind, resource);
          });
        };
        _proto.prepare = function prepare(frequency, binds, vertBinds, fragBinds) {
          var _this3 = this;
          if (vertBinds === void 0) {
            vertBinds = [];
          }
          if (fragBinds === void 0) {
            fragBinds = [];
          }
          // set null
          var layout = this._layout;
          if (!binds) {
            var device = WebGPUDeviceManager.instance;
            if (!this._bindGroupEntries.size) {
              var gpuSetLayout = device.defaultResource.setLayout;
              var binding = gpuSetLayout.bindings[0];
              this._bindBufferEntry(binding, device.defaultResource.buffer);
              this._needUpdate = true;
              this.prepare(frequency, [-1]);
            } else {
              this.prepare(frequency, [-1]);
            }
            // this._resetPrepareDynOffsets();
            return;
          }
          var isLowFrequency = frequency === DescUpdateFrequency.LOW;
          var breakUpdate = !this._needUpdate && (isLowFrequency ? this._gpuDescriptorSet.bindGroup : isBound(binds, this._currBinds) && isBound(binds, layout.currBinds)) && this._hasIncludeDynamic() && this._isResourceChange(binds);
          if (breakUpdate) return;
          this._needUpdate = false;
          this._currBinds = binds;
          this._resetPrepareDynOffsets();
          this._prepareEntries.length = 0;
          if (!isLowFrequency) {
            binds.forEach(function (bind) {
              var currBind = bind < 0 ? 0 : bind;
              var currGrpEntry = _this3._bindGroupEntries.get(currBind);
              if (!currGrpEntry && bind < 0) {
                currGrpEntry = Array.from(_this3._bindGroupEntries.values())[0];
              }
              if (_this3._dynamicOffsets.includes(currGrpEntry.binding)) {
                _this3._prepareDynOffsets.push(currGrpEntry.binding);
                _this3._dynamicOffsetNum++;
              }
              _this3._prepareEntries.push(currGrpEntry);
            });
          } else {
            this._bindGroupEntries.forEach(function (val, currBind) {
              if (val.resource instanceof GPUTextureView) {
                var _layout$bindGrpLayout, _layout$bindGrpLayout2;
                var currTex = _this3._textures[currBind];
                var texFormat = FormatToWGPUFormatType(currTex.format);
                if (((_layout$bindGrpLayout = layout.bindGrpLayoutEntries.get(currBind)) === null || _layout$bindGrpLayout === void 0 ? void 0 : (_layout$bindGrpLayout2 = _layout$bindGrpLayout.texture) === null || _layout$bindGrpLayout2 === void 0 ? void 0 : _layout$bindGrpLayout2.sampleType) !== texFormat) {
                  layout.updateBindGroupLayout(layout.gpuDescriptorSetLayout.bindings[currBind], null, currTex, null);
                }
              }
              _this3._prepareEntries.push(val);
              if (_this3._dynamicOffsets.includes(currBind)) {
                _this3._prepareDynOffsets.push(currBind);
                _this3._dynamicOffsetNum++;
              }
            });
          }
          layout.prepare(frequency, binds, vertBinds, fragBinds);
          this._createBindGroup();
        };
        _proto._createBindGroup = function _createBindGroup() {
          var device = WebGPUDeviceManager.instance;
          var nativeDevice = device.nativeDevice;
          var layout = this._layout;
          var bindGroup = nativeDevice === null || nativeDevice === void 0 ? void 0 : nativeDevice.createBindGroup({
            layout: layout.gpuDescriptorSetLayout.bindGroupLayout,
            entries: this._prepareEntries
          });
          this._gpuDescriptorSet.bindGroupLayout = layout.gpuDescriptorSetLayout.bindGroupLayout;
          this._gpuDescriptorSet.bindGroup = bindGroup;
        };
        _proto.update = function update() {
          this._applyBindGroup();
        };
        _createClass(WebGPUDescriptorSet, [{
          key: "gpuDescriptorSet",
          get: function get() {
            return this._gpuDescriptorSet;
          }
        }, {
          key: "dynamicOffsetCount",
          get: function get() {
            return this._dynamicOffsetNum;
          }
        }]);
        return WebGPUDescriptorSet;
      }(DescriptorSet));
    }
  };
});