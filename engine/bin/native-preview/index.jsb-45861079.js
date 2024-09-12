System.register(['./index-86ba1af4.js', './device-fe365cc2.js', './pipeline-sub-state.jsb-fb23e4a9.js'], (function (exports) {
    'use strict';
    var settings, Settings, sys, BrowserType, legacyCC, errorID, screen, EDITOR, getError, replaceProperty, removeProperty, DeviceInfo, SwapchainInfo, Device$1, defines, PipelineStateInfo, BlendTarget, BlendState, RasterizerState, DepthStencilState;
    return {
        setters: [function (module) {
            settings = module.a$;
            Settings = module.a_;
            sys = module.aM;
            BrowserType = module.co;
            legacyCC = module.l;
            errorID = module.f;
            screen = module.aL;
            EDITOR = module.bN;
            getError = module.aJ;
            replaceProperty = module.ag;
            removeProperty = module.ah;
        }, function (module) {
            DeviceInfo = module.a6;
            SwapchainInfo = module.a5;
            Device$1 = module.a$;
            defines = module.b0;
            PipelineStateInfo = module.P;
        }, function (module) {
            BlendTarget = module.a;
            BlendState = module.B;
            RasterizerState = module.R;
            DepthStencilState = module.D;
        }],
        execute: (function () {

            let LegacyRenderMode; exports('L', LegacyRenderMode);
            (function (LegacyRenderMode) {
              LegacyRenderMode[LegacyRenderMode["AUTO"] = 0] = "AUTO";
              LegacyRenderMode[LegacyRenderMode["CANVAS"] = 1] = "CANVAS";
              LegacyRenderMode[LegacyRenderMode["WEBGL"] = 2] = "WEBGL";
              LegacyRenderMode[LegacyRenderMode["HEADLESS"] = 3] = "HEADLESS";
              LegacyRenderMode[LegacyRenderMode["WEBGPU"] = 4] = "WEBGPU";
            })(LegacyRenderMode || (exports('L', LegacyRenderMode = {})));
            let RenderType; exports('R', RenderType);
            (function (RenderType) {
              RenderType[RenderType["UNKNOWN"] = -1] = "UNKNOWN";
              RenderType[RenderType["CANVAS"] = 0] = "CANVAS";
              RenderType[RenderType["WEBGL"] = 1] = "WEBGL";
              RenderType[RenderType["WEBGPU"] = 2] = "WEBGPU";
              RenderType[RenderType["OPENGL"] = 3] = "OPENGL";
              RenderType[RenderType["HEADLESS"] = 4] = "HEADLESS";
            })(RenderType || (exports('R', RenderType = {})));
            class DeviceManager {
              constructor() {
                this.initialized = false;
                this._gfxDevice = void 0;
                this._canvas = null;
                this._swapchain = void 0;
                this._renderType = RenderType.UNKNOWN;
                this._deviceInitialized = false;
              }
              get gfxDevice() {
                return this._gfxDevice;
              }
              get swapchain() {
                return this._swapchain;
              }
              _tryInitializeWebGPUDevice(DeviceConstructor, info) {
                if (this._deviceInitialized) {
                  return Promise.resolve(true);
                }
                if (DeviceConstructor) {
                  this._gfxDevice = new DeviceConstructor();
                  return new Promise((resolve, reject) => {
                    this._gfxDevice.initialize(info).then(val => {
                      this._deviceInitialized = val;
                      resolve(val);
                    }).catch(err => {
                      reject(err);
                    });
                  });
                }
                return Promise.resolve(false);
              }
              _tryInitializeDeviceSync(DeviceConstructor, info) {
                if (this._deviceInitialized) {
                  return true;
                }
                if (DeviceConstructor) {
                  this._gfxDevice = new DeviceConstructor();
                  this._deviceInitialized = this._gfxDevice.initialize(info);
                }
                return this._deviceInitialized;
              }
              init(canvas, bindingMappingInfo) {
                if (this.initialized) {
                  return true;
                }
                const renderMode = settings.querySettings(Settings.Category.RENDERING, 'renderMode');
                this._canvas = canvas;
                if (this._canvas) {
                  this._canvas.oncontextmenu = () => false;
                }
                this._renderType = this._determineRenderType(renderMode);
                this._deviceInitialized = false;
                const deviceInfo = new DeviceInfo(bindingMappingInfo);
                if (this._renderType === RenderType.WEBGL || this._renderType === RenderType.WEBGPU) {
                  if (globalThis.gfx) {
                    this._gfxDevice = gfx.DeviceManager.create(deviceInfo);
                  } else {
                    let useWebGL2 = !!globalThis.WebGL2RenderingContext;
                    globalThis.navigator.userAgent.toLowerCase();
                    if (sys.browserType === BrowserType.UC) {
                      useWebGL2 = false;
                    }
                    Device$1.canvas = canvas;
                    if (this._renderType === RenderType.WEBGPU && legacyCC.WebGPUDevice) {
                      return new Promise((resolve, reject) => {
                        this._tryInitializeWebGPUDevice(legacyCC.WebGPUDevice, deviceInfo).then(val => {
                          this._initSwapchain();
                          resolve(val);
                        }).catch(err => {
                          reject(err);
                        });
                      });
                    }
                    if (useWebGL2 && legacyCC.WebGL2Device) {
                      this._tryInitializeDeviceSync(legacyCC.WebGL2Device, deviceInfo);
                    }
                    if (legacyCC.WebGLDevice) {
                      this._tryInitializeDeviceSync(legacyCC.WebGLDevice, deviceInfo);
                    }
                    if (legacyCC.EmptyDevice) {
                      this._tryInitializeDeviceSync(legacyCC.EmptyDevice, deviceInfo);
                    }
                    this._initSwapchain();
                  }
                } else if (this._renderType === RenderType.HEADLESS && legacyCC.EmptyDevice) {
                  this._tryInitializeDeviceSync(legacyCC.EmptyDevice, deviceInfo);
                  this._initSwapchain();
                }
                if (!this._gfxDevice) {
                  errorID(16337);
                  this._renderType = RenderType.UNKNOWN;
                  return false;
                }
                return true;
              }
              _initSwapchain() {
                const swapchainInfo = new SwapchainInfo(1, this._canvas);
                const windowSize = screen.windowSize;
                swapchainInfo.width = windowSize.width;
                swapchainInfo.height = windowSize.height;
                this._swapchain = this._gfxDevice.createSwapchain(swapchainInfo);
              }
              _supportWebGPU() {
                return 'gpu' in globalThis.navigator;
              }
              _determineRenderType(renderMode) {
                if (typeof renderMode !== 'number' || renderMode > LegacyRenderMode.WEBGPU || renderMode < LegacyRenderMode.AUTO) {
                  renderMode = LegacyRenderMode.AUTO;
                }
                let renderType = RenderType.CANVAS;
                let supportRender = false;
                if (renderMode === LegacyRenderMode.CANVAS) {
                  renderType = RenderType.CANVAS;
                  supportRender = true;
                } else if (renderMode === LegacyRenderMode.AUTO || renderMode === LegacyRenderMode.WEBGPU) {
                  renderType = this._supportWebGPU() && !EDITOR ? RenderType.WEBGPU : RenderType.WEBGL;
                  supportRender = true;
                } else if (renderMode === LegacyRenderMode.WEBGL) {
                  renderType = RenderType.WEBGL;
                  supportRender = true;
                } else if (renderMode === LegacyRenderMode.HEADLESS) {
                  renderType = RenderType.HEADLESS;
                  supportRender = true;
                }
                if (!supportRender) {
                  throw new Error(getError(3820, renderMode));
                }
                return renderType;
              }
            } exports('D', DeviceManager);
            const deviceManager = exports('d', new DeviceManager());

            const polyfills = {
              GFXDevice: true,
              GFXBuffer: true,
              GFXTexture: true,
              GFXSampler: true,
              GFXShader: true,
              GFXInputAssembler: true,
              GFXRenderPass: true,
              GFXFramebuffer: true,
              GFXPipelineState: true,
              GFXCommandBuffer: true,
              GFXQueue: true,
              GFXObjectType: true,
              GFXObject: false,
              GFXAttributeName: true,
              GFXType: true,
              GFXFormat: true,
              GFXBufferUsageBit: true,
              GFXMemoryUsageBit: true,
              GFXBufferFlagBit: true,
              GFXBufferAccessBit: 'MemoryAccessBit',
              GFXPrimitiveMode: true,
              GFXPolygonMode: true,
              GFXShadeModel: true,
              GFXCullMode: true,
              GFXComparisonFunc: true,
              GFXStencilOp: true,
              GFXBlendOp: true,
              GFXBlendFactor: true,
              GFXColorMask: true,
              GFXFilter: true,
              GFXAddress: true,
              GFXTextureType: true,
              GFXTextureUsageBit: true,
              GFXSampleCount: true,
              GFXTextureFlagBit: true,
              GFXShaderStageFlagBit: true,
              GFXDescriptorType: true,
              GFXCommandBufferType: true,
              GFXLoadOp: true,
              GFXStoreOp: true,
              GFXPipelineBindPoint: true,
              GFXDynamicStateFlagBit: true,
              GFXStencilFace: true,
              GFXQueueType: true,
              GFXRect: true,
              GFXViewport: true,
              GFXColor: true,
              GFXClearFlag: true,
              GFXOffset: true,
              GFXExtent: true,
              GFXTextureSubres: 'TextureSubresLayers',
              GFXTextureCopy: true,
              GFXBufferTextureCopy: true,
              GFXFormatType: true,
              GFXFormatInfo: true,
              GFXMemoryStatus: true,
              GFXFormatInfos: true,
              GFXFormatSize: true,
              GFXFormatSurfaceSize: true,
              GFXGetTypeSize: true,
              getTypedArrayConstructor: false
            };
            for (const name in polyfills) {
              let newName = polyfills[name];
              if (newName === true) {
                newName = name.slice(3);
              } else if (newName === false) {
                newName = name;
              }
              replaceProperty(legacyCC, 'cc', [{
                name,
                newName,
                target: legacyCC.gfx,
                targetName: 'cc.gfx'
              }]);
            }
            removeProperty(legacyCC, 'cc', [{
              name: 'GFX_MAX_VERTEX_ATTRIBUTES'
            }, {
              name: 'GFX_MAX_TEXTURE_UNITS'
            }, {
              name: 'GFX_MAX_ATTACHMENTS'
            }, {
              name: 'GFX_MAX_BUFFER_BINDINGS'
            }, {
              name: 'GFXTextureLayout'
            }]);

            const DescriptorSet = exports('a', gfx.DescriptorSet);
            const Buffer = exports('B', gfx.Buffer);
            const CommandBuffer = exports('C', gfx.CommandBuffer);
            const Device = exports('b', gfx.Device);
            const Swapchain = exports('S', gfx.Swapchain);
            const Framebuffer = exports('F', gfx.Framebuffer);
            const InputAssembler = exports('I', gfx.InputAssembler);
            const DescriptorSetLayout = exports('c', gfx.DescriptorSetLayout);
            const PipelineLayout = exports('e', gfx.PipelineLayout);
            const PipelineState = exports('P', gfx.PipelineState);
            const Queue = exports('Q', gfx.Queue);
            const RenderPass = exports('f', gfx.RenderPass);
            const Shader = exports('g', gfx.Shader);
            const Texture = exports('T', gfx.Texture);
            const Sampler = exports('h', gfx.Sampler);
            const GeneralBarrier = exports('G', gfx.GeneralBarrier);
            const TextureBarrier = exports('i', gfx.TextureBarrier);
            const polyfillCC = Object.assign({}, defines);
            polyfillCC.GFXObject = gfx.GFXObject;
            polyfillCC.Device = gfx.Device;
            polyfillCC.Swapchain = gfx.Swapchain;
            polyfillCC.Buffer = gfx.Buffer;
            polyfillCC.Texture = gfx.Texture;
            polyfillCC.Sampler = gfx.Sampler;
            polyfillCC.Shader = gfx.Shader;
            polyfillCC.InputAssembler = gfx.InputAssembler;
            polyfillCC.RenderPass = gfx.RenderPass;
            polyfillCC.Framebuffer = gfx.Framebuffer;
            polyfillCC.DescriptorSet = gfx.DescriptorSet;
            polyfillCC.DescriptorSetLayout = gfx.DescriptorSetLayout;
            polyfillCC.PipelineLayout = gfx.PipelineLayout;
            polyfillCC.PipelineState = gfx.PipelineState;
            polyfillCC.CommandBuffer = gfx.CommandBuffer;
            polyfillCC.Queue = gfx.Queue;
            polyfillCC.GeneralBarrier = gfx.GeneralBarrier;
            polyfillCC.TextureBarrier = gfx.TextureBarrier;
            legacyCC.gfx = polyfillCC;
            polyfillCC.BlendTarget = BlendTarget;
            polyfillCC.BlendState = BlendState;
            polyfillCC.RasterizerState = RasterizerState;
            polyfillCC.DepthStencilState = DepthStencilState;
            polyfillCC.PipelineStateInfo = PipelineStateInfo;

        })
    };
}));
