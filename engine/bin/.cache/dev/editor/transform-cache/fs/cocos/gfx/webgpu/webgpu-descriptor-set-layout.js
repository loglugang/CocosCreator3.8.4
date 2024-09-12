System.register("q-bundled:///fs/cocos/gfx/webgpu/webgpu-descriptor-set-layout.js", ["../base/descriptor-set-layout.js", "./webgpu-commands.js", "../base/define.js", "./define.js"], function (_export, _context) {
  "use strict";

  var DescriptorSetLayout, GFXStageToWebGPUStage, GFXDescTypeToGPUBufferDescType, GFXSamplerToGPUSamplerDescType, SEPARATE_SAMPLER_BINDING_OFFSET, TextureSampleTypeTrait, DESCRIPTOR_DYNAMIC_TYPE, Format, DescriptorType, DescUpdateFrequency, WebGPUDeviceManager, isBound, WebGPUDescriptorSetLayout;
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

  function FormatToWGPUFormatType(format) {
    if (format === Format.DEPTH_STENCIL) {
      return 'unfilterable-float';
    }
    return TextureSampleTypeTrait(format);
  }
  _export({
    FormatToWGPUFormatType: FormatToWGPUFormatType,
    WebGPUDescriptorSetLayout: void 0
  });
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
      _export("WebGPUDescriptorSetLayout", WebGPUDescriptorSetLayout = class WebGPUDescriptorSetLayout extends DescriptorSetLayout {
        constructor(...args) {
          super(...args);
          this._gpuDescriptorSetLayout = null;
          this._bindGrpLayoutEntries = new Map();
          this._hasChange = false;
          this._currBinds = [];
          this._prepareEntries = [];
          this.buffers = new Map();
          this.textures = new Map();
          this.samplers = new Map();
          this.references = [];
        }
        get gpuDescriptorSetLayout() {
          return this._gpuDescriptorSetLayout;
        }
        get currBinds() {
          return this._currBinds;
        }
        get prepareEntries() {
          return this._prepareEntries;
        }
        get bindGrpLayoutEntries() {
          return this._bindGrpLayoutEntries;
        }
        get hasChanged() {
          return this._hasChange;
        }
        resetChanged() {
          this._hasChange = false;
        }
        initialize(info) {
          Array.prototype.push.apply(this._bindings, info.bindings);
          let descriptorCount = 0;
          let maxBinding = -1;
          const flattenedIndices = [];
          const bindingSize = this._bindings.length;
          for (let i = 0; i < bindingSize; i++) {
            const binding = this._bindings[i];
            flattenedIndices.push(descriptorCount);
            descriptorCount += binding.count;
            if (binding.binding > maxBinding) maxBinding = binding.binding;
          }
          this._bindingIndices = Array(maxBinding + 1).fill(-1);
          const descriptorIndices = this._descriptorIndices = Array(maxBinding + 1).fill(-1);
          for (let i = 0; i < bindingSize; i++) {
            const binding = this._bindings[i];
            this._bindingIndices[binding.binding] = i;
            descriptorIndices[binding.binding] = flattenedIndices[i];
          }
          const dynamicBindings = [];
          for (let i = 0; i < bindingSize; i++) {
            const binding = this._bindings[i];
            if (binding.descriptorType & DESCRIPTOR_DYNAMIC_TYPE) {
              for (let j = 0; j < binding.count; j++) {
                dynamicBindings.push(binding.binding);
              }
            }
          }
          this._gpuDescriptorSetLayout = {
            bindings: this._bindings,
            dynamicBindings,
            descriptorIndices,
            descriptorCount,
            bindGroupLayout: null
          };
        }

        // In order to avoid binding exceeding the number specified by webgpu,
        // gpulayout changes dynamically instead of binding everything at once.
        updateBindGroupLayout(binding, buffer, texture, sampler) {
          let bindIdx = binding.binding;
          const visibility = GFXStageToWebGPUStage(binding.stageFlags);
          const entries = this._bindGrpLayoutEntries;
          const wgpuDeviceInst = WebGPUDeviceManager.instance;
          if (sampler) {
            bindIdx += SEPARATE_SAMPLER_BINDING_OFFSET;
          }
          const currEntry = {};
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
            const targetTex = texture;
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
            const currTex = entries.get(bindIdx - SEPARATE_SAMPLER_BINDING_OFFSET);
            const isUnFilter = currTex.texture.sampleType === 'unfilterable-float';
            currEntry.sampler = {
              type: isUnFilter ? 'non-filtering' : GFXSamplerToGPUSamplerDescType(sampler.info)
            };
            // const defaultSampler = wgpuDeviceInst.getDefaultDescResources(currEntry, sampler.gpuSampler) as WebGPUSampler;
            // this.samplers.set(bindIdx, defaultSampler);
            entries.set(bindIdx, currEntry);
          }
        }
        removeRef(ref) {
          const index = this.references.indexOf(ref);
          if (index !== -1) {
            this.references.splice(index, 1);
          }
          if (this.references.length === 0) {
            this.clear();
          }
        }
        addRef(ref) {
          if (!this.references.includes(ref)) {
            this.references.push(ref);
          }
        }
        resetGroupLayout() {
          var _this$_gpuDescriptorS;
          if ((_this$_gpuDescriptorS = this._gpuDescriptorSetLayout) !== null && _this$_gpuDescriptorS !== void 0 && _this$_gpuDescriptorS.bindGroupLayout) {
            this._gpuDescriptorSetLayout.bindGroupLayout = null;
            this._hasChange = true;
          }
        }
        prepare(frequency, binds, vertBinds = [], fragBinds = []) {
          if (isBound(binds, this._currBinds) && frequency !== DescUpdateFrequency.LOW && binds.length === this._prepareEntries.length) return;
          this._currBinds = binds;
          if (frequency !== DescUpdateFrequency.LOW) {
            this._prepareEntries.length = 0;
            binds.forEach(bind => {
              let currGrpEntryLayout = this._bindGrpLayoutEntries.get(bind < 0 ? 0 : bind);
              if (!currGrpEntryLayout && bind < 0) {
                currGrpEntryLayout = Array.from(this._bindGrpLayoutEntries.values())[0];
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
              this._prepareEntries.push(currGrpEntryLayout);
            });
          } else {
            this._prepareEntries = Array.from(this._bindGrpLayoutEntries.values());
          }
          this._hasChange = true;
          const nativeDevice = WebGPUDeviceManager.instance.nativeDevice;
          const bindGrpLayout = nativeDevice === null || nativeDevice === void 0 ? void 0 : nativeDevice.createBindGroupLayout({
            entries: this._prepareEntries
          });
          this._gpuDescriptorSetLayout.bindGroupLayout = bindGrpLayout;
        }
        clear() {
          this.buffers.clear();
          this.textures.clear();
          this.samplers.clear();
          this._bindGrpLayoutEntries.clear();
        }
        destroy() {
          this._bindings.length = 0;
          this.clear();
          this._gpuDescriptorSetLayout = null;
        }
      });
    }
  };
});