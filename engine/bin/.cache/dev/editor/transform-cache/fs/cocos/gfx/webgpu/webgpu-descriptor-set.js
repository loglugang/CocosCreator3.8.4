System.register("q-bundled:///fs/cocos/gfx/webgpu/webgpu-descriptor-set.js", ["../base/descriptor-set.js", "./webgpu-buffer.js", "./webgpu-sampler.js", "./webgpu-texture.js", "./webgpu-descriptor-set-layout.js", "../base/define.js", "./define.js", "./webgpu-commands.js"], function (_export, _context) {
  "use strict";

  var DescriptorSet, WebGPUBuffer, WebGPUSampler, WebGPUTexture, FormatToWGPUFormatType, DESCRIPTOR_BUFFER_TYPE, DESCRIPTOR_SAMPLER_TYPE, DescriptorType, Filter, DescUpdateFrequency, WebGPUDeviceManager, isBound, SEPARATE_SAMPLER_BINDING_OFFSET, WebGPUDescriptorSet;
  _export("WebGPUDescriptorSet", void 0);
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
      /*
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
      _export("WebGPUDescriptorSet", WebGPUDescriptorSet = class WebGPUDescriptorSet extends DescriptorSet {
        constructor(...args) {
          super(...args);
          this._gpuDescriptorSet = null;
          this._bindGroupEntries = new Map();
          this._prepareEntries = [];
          this._currBinds = [];
          this._needUpdate = false;
          this._prepareDynOffsets = [];
          this._dynamicOffsets = [];
          this._dynamicOffsetNum = 0;
        }
        get gpuDescriptorSet() {
          return this._gpuDescriptorSet;
        }
        get dynamicOffsetCount() {
          return this._dynamicOffsetNum;
        }
        initialize(info) {
          const layout = this._layout = info.layout;
          layout.addRef(this);
          const {
            bindings,
            descriptorIndices,
            descriptorCount
          } = layout.gpuDescriptorSetLayout;
          this._buffers = Array(descriptorCount).fill(null);
          this._textures = Array(descriptorCount).fill(null);
          this._samplers = Array(descriptorCount).fill(null);
          const gpuDescriptors = [];
          const bindGroup = null;
          const bindGroupLayout = null;
          this._gpuDescriptorSet = {
            gpuDescriptors,
            descriptorIndices,
            bindGroup,
            bindGroupLayout
          };
          const bindingSize = bindings.length;
          for (let i = 0; i < bindingSize; ++i) {
            const binding = bindings[i];
            const bindCount = binding.count;
            for (let j = 0; j < bindCount; j++) {
              gpuDescriptors.push({
                type: binding.descriptorType,
                gpuBuffer: null,
                gpuTexture: null,
                gpuSampler: null
              });
            }
          }
        }
        destroy() {
          const layout = this._layout; // .removeRef(this);
          layout.removeRef(this);
          this._layout = null;
          this._gpuDescriptorSet = null;
          this._buffers.length = 0;
          this._textures.length = 0;
          this._samplers.length = 0;
          this._bindGroupEntries.clear();
        }
        _bindBufferEntry(bind, buffer) {
          const destBind = this._gpuDescriptorSet.gpuDescriptors[bind.binding];
          if (destBind) {
            destBind.gpuBuffer = buffer.gpuBuffer;
          }
          const layout = this._layout;
          const nativeBuffer = buffer.gpuBuffer.gpuBuffer;
          const bindGrpEntry = {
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
        }
        _bindTextureEntry(bind, texture) {
          this._gpuDescriptorSet.gpuDescriptors[bind.binding].gpuTexture = texture.gpuTexture;
          const layout = this._layout;
          const nativeTexView = texture.getNativeTextureView();
          const bindGrpEntry = {
            binding: bind.binding,
            resource: nativeTexView
          };
          layout.updateBindGroupLayout(bind, null, texture, null);
          this._bindGroupEntries.set(bindGrpEntry.binding, bindGrpEntry);
          texture.resetChange();
        }
        _bindSamplerEntry(bind, sampler) {
          const samplerIdx = bind.binding + SEPARATE_SAMPLER_BINDING_OFFSET;
          this._gpuDescriptorSet.gpuDescriptors[bind.binding].gpuSampler = sampler.gpuSampler;
          const layout = this._layout;
          const currTexture = this._textures[bind.binding];
          const levelCount = currTexture.levelCount;
          const texFormat = currTexture.format;
          const isUnFilter = FormatToWGPUFormatType(texFormat) === 'unfilterable-float';
          if (isUnFilter) {
            sampler.gpuSampler.minFilter = Filter.POINT;
            sampler.gpuSampler.magFilter = Filter.POINT;
            sampler.gpuSampler.mipFilter = Filter.POINT;
          }
          const currGPUSampler = sampler.createGPUSampler(levelCount);
          const bindSamplerGrpEntry = {
            binding: samplerIdx,
            resource: currGPUSampler
          };
          layout.updateBindGroupLayout(bind, null, null, sampler);
          this._bindGroupEntries.set(samplerIdx, bindSamplerGrpEntry);
          sampler.resetChange();
        }
        _bindResourceEntry(bind, resource) {
          const gpuSetLayout = this.layout;
          const binding = gpuSetLayout.bindings[bind];
          if (resource instanceof WebGPUBuffer) {
            this._bindBufferEntry(binding, resource);
          } else if (resource instanceof WebGPUTexture) {
            this._bindTextureEntry(binding, resource);
          } else if (resource instanceof WebGPUSampler) {
            this._bindSamplerEntry(binding, resource);
          }
        }
        _applyBindGroup() {
          if (this._isDirty && this._gpuDescriptorSet) {
            const layout = this._layout;
            this._bindGroupEntries.clear();
            this._dynamicOffsets.length = 0;
            const descriptors = this._gpuDescriptorSet.gpuDescriptors;
            const descCount = descriptors.length;
            for (let i = 0; i < descCount; ++i) {
              const binding = layout.gpuDescriptorSetLayout.bindings[i];
              const bindIdx = binding.binding;
              // const isNeedBind = this._isNeedBindFromLayout(bindIdx);
              if (descriptors[i].type & DESCRIPTOR_BUFFER_TYPE) {
                const buffer = this._buffers[i];
                if (buffer) {
                  this._bindBufferEntry(binding, buffer);
                  if (descriptors[i].type & (DescriptorType.DYNAMIC_STORAGE_BUFFER | DescriptorType.DYNAMIC_UNIFORM_BUFFER)) {
                    this._dynamicOffsets.push(bindIdx);
                  }
                }
              } else if (descriptors[i].type & DESCRIPTOR_SAMPLER_TYPE) {
                // texture
                const currTex = this._textures[i];
                if (currTex) {
                  this._bindTextureEntry(binding, currTex);
                }
                // sampler
                const currSampler = this._samplers[i];
                if (currSampler) {
                  this._bindSamplerEntry(binding, currSampler);
                }
              }
            }
            this._isDirty = false;
            this._needUpdate = true;
          }
        }
        _resetPrepareDynOffsets() {
          this._prepareDynOffsets.length = 0;
          this._dynamicOffsetNum = 0;
        }
        _hasIncludeDynamic() {
          if (!this._dynamicOffsets.length) {
            this._resetPrepareDynOffsets();
            return true;
          }
          for (const entry of this._prepareEntries) {
            if (this._dynamicOffsets.includes(entry.binding) && !this._prepareDynOffsets.includes(entry.binding)) {
              return false;
            }
          }
          return true;
        }
        _hasResourceChange(bind, resource) {
          if (resource && resource.hasChange) {
            this._bindResourceEntry(bind, resource);
            return true;
          }
          return false;
        }
        _isResourceChange(binds) {
          return binds.every(bind => {
            const resource = this._buffers[bind] || this._textures[bind] || this._samplers[bind];
            return !this._hasResourceChange(bind, resource);
          });
        }
        prepare(frequency, binds, vertBinds = [], fragBinds = []) {
          // set null
          const layout = this._layout;
          if (!binds) {
            const device = WebGPUDeviceManager.instance;
            if (!this._bindGroupEntries.size) {
              const gpuSetLayout = device.defaultResource.setLayout;
              const binding = gpuSetLayout.bindings[0];
              this._bindBufferEntry(binding, device.defaultResource.buffer);
              this._needUpdate = true;
              this.prepare(frequency, [-1]);
            } else {
              this.prepare(frequency, [-1]);
            }
            // this._resetPrepareDynOffsets();
            return;
          }
          const isLowFrequency = frequency === DescUpdateFrequency.LOW;
          const breakUpdate = !this._needUpdate && (isLowFrequency ? this._gpuDescriptorSet.bindGroup : isBound(binds, this._currBinds) && isBound(binds, layout.currBinds)) && this._hasIncludeDynamic() && this._isResourceChange(binds);
          if (breakUpdate) return;
          this._needUpdate = false;
          this._currBinds = binds;
          this._resetPrepareDynOffsets();
          this._prepareEntries.length = 0;
          if (!isLowFrequency) {
            binds.forEach(bind => {
              const currBind = bind < 0 ? 0 : bind;
              let currGrpEntry = this._bindGroupEntries.get(currBind);
              if (!currGrpEntry && bind < 0) {
                currGrpEntry = Array.from(this._bindGroupEntries.values())[0];
              }
              if (this._dynamicOffsets.includes(currGrpEntry.binding)) {
                this._prepareDynOffsets.push(currGrpEntry.binding);
                this._dynamicOffsetNum++;
              }
              this._prepareEntries.push(currGrpEntry);
            });
          } else {
            this._bindGroupEntries.forEach((val, currBind) => {
              if (val.resource instanceof GPUTextureView) {
                var _layout$bindGrpLayout, _layout$bindGrpLayout2;
                const currTex = this._textures[currBind];
                const texFormat = FormatToWGPUFormatType(currTex.format);
                if (((_layout$bindGrpLayout = layout.bindGrpLayoutEntries.get(currBind)) === null || _layout$bindGrpLayout === void 0 ? void 0 : (_layout$bindGrpLayout2 = _layout$bindGrpLayout.texture) === null || _layout$bindGrpLayout2 === void 0 ? void 0 : _layout$bindGrpLayout2.sampleType) !== texFormat) {
                  layout.updateBindGroupLayout(layout.gpuDescriptorSetLayout.bindings[currBind], null, currTex, null);
                }
              }
              this._prepareEntries.push(val);
              if (this._dynamicOffsets.includes(currBind)) {
                this._prepareDynOffsets.push(currBind);
                this._dynamicOffsetNum++;
              }
            });
          }
          layout.prepare(frequency, binds, vertBinds, fragBinds);
          this._createBindGroup();
        }
        _createBindGroup() {
          const device = WebGPUDeviceManager.instance;
          const nativeDevice = device.nativeDevice;
          const layout = this._layout;
          const bindGroup = nativeDevice === null || nativeDevice === void 0 ? void 0 : nativeDevice.createBindGroup({
            layout: layout.gpuDescriptorSetLayout.bindGroupLayout,
            entries: this._prepareEntries
          });
          this._gpuDescriptorSet.bindGroupLayout = layout.gpuDescriptorSetLayout.bindGroupLayout;
          this._gpuDescriptorSet.bindGroup = bindGroup;
        }
        update() {
          this._applyBindGroup();
        }
      });
    }
  };
});