System.register(['./index-86ba1af4.js', './index.jsb-d5368ab6.js', './zlib.min-34166cb0.js', './define-92868f6c.js', './index.jsb-45861079.js', './device-fe365cc2.js', './pipeline-sub-state.jsb-fb23e4a9.js', './recycle-pool-e82a49cb.js'], (function (exports) {
	'use strict';
	var packRGBE, legacyCC, UpdateFrequency, ParameterType, ResourceResidency, QueueHint, ResourceDimension, ResourceFlags, TaskType, SceneFlags, LightingMode, AttachmentType, AccessType, ClearValueType, LightInfo, DescriptorTypeOrder, Descriptor, DescriptorBlock, DescriptorBlockFlattened, DescriptorBlockIndex, ResolveFlags, ResolvePair, CopyPair, UploadPair, MovePair, PipelineStatistics, RenderCommonObjectPool, saveLightInfo, loadLightInfo, saveDescriptor, loadDescriptor, saveDescriptorBlock, loadDescriptorBlock, saveDescriptorBlockFlattened, loadDescriptorBlockFlattened, saveDescriptorBlockIndex, loadDescriptorBlockIndex, saveResolvePair, loadResolvePair, saveCopyPair, loadCopyPair, saveMovePair, loadMovePair, savePipelineStatistics, loadPipelineStatistics, PipelineType, SubpassCapabilities, PipelineCapabilities, setEditorPipelineSettings, getEditorPipelineSettings, forceResizeAllWindows, defaultWindowResize, dispatchResizeEvents, INVALID_ID, enableEffectImport, createCustomPipeline, customPipelineBuilderMap, setCustomPipeline, getCustomPipeline, init, destroy, getPassID, getSubpassID, getPhaseID, completePhaseName;
	return {
		setters: [function (module) {
			packRGBE = module.cU;
			legacyCC = module.l;
		}, function (module) {
			UpdateFrequency = module.U;
			ParameterType = module.P;
			ResourceResidency = module.R;
			QueueHint = module.Q;
			ResourceDimension = module.a;
			ResourceFlags = module.b;
			TaskType = module.T;
			SceneFlags = module.S;
			LightingMode = module.L;
			AttachmentType = module.A;
			AccessType = module.c;
			ClearValueType = module.C;
			LightInfo = module.d;
			DescriptorTypeOrder = module.D;
			Descriptor = module.e;
			DescriptorBlock = module.f;
			DescriptorBlockFlattened = module.g;
			DescriptorBlockIndex = module.h;
			ResolveFlags = module.i;
			ResolvePair = module.j;
			CopyPair = module.k;
			UploadPair = module.l;
			MovePair = module.M;
			PipelineStatistics = module.m;
			RenderCommonObjectPool = module.n;
			saveLightInfo = module.s;
			loadLightInfo = module.o;
			saveDescriptor = module.p;
			loadDescriptor = module.q;
			saveDescriptorBlock = module.r;
			loadDescriptorBlock = module.t;
			saveDescriptorBlockFlattened = module.u;
			loadDescriptorBlockFlattened = module.v;
			saveDescriptorBlockIndex = module.w;
			loadDescriptorBlockIndex = module.x;
			saveResolvePair = module.y;
			loadResolvePair = module.z;
			saveCopyPair = module.B;
			loadCopyPair = module.E;
			saveMovePair = module.F;
			loadMovePair = module.G;
			savePipelineStatistics = module.H;
			loadPipelineStatistics = module.I;
			PipelineType = module.J;
			SubpassCapabilities = module.K;
			PipelineCapabilities = module.N;
			setEditorPipelineSettings = module.O;
			getEditorPipelineSettings = module.V;
			forceResizeAllWindows = module.W;
			defaultWindowResize = module.X;
			dispatchResizeEvents = module.Y;
			INVALID_ID = module.Z;
			enableEffectImport = module._;
			createCustomPipeline = module.$;
			customPipelineBuilderMap = module.a0;
			setCustomPipeline = module.a1;
			getCustomPipeline = module.a2;
			init = module.a3;
			destroy = module.a4;
			getPassID = module.a5;
			getSubpassID = module.a6;
			getPhaseID = module.a7;
			completePhaseName = module.a8;
		}, function () {}, function () {}, function () {}, function () {}, function () {}, function () {}],
		execute: (function () {

			var rendering = /*#__PURE__*/Object.freeze({
				__proto__: null,
				get UpdateFrequency () { return UpdateFrequency; },
				ParameterType: ParameterType,
				get ResourceResidency () { return ResourceResidency; },
				get QueueHint () { return QueueHint; },
				get ResourceDimension () { return ResourceDimension; },
				get ResourceFlags () { return ResourceFlags; },
				TaskType: TaskType,
				get SceneFlags () { return SceneFlags; },
				LightingMode: LightingMode,
				AttachmentType: AttachmentType,
				get AccessType () { return AccessType; },
				ClearValueType: ClearValueType,
				LightInfo: LightInfo,
				DescriptorTypeOrder: DescriptorTypeOrder,
				Descriptor: Descriptor,
				DescriptorBlock: DescriptorBlock,
				DescriptorBlockFlattened: DescriptorBlockFlattened,
				DescriptorBlockIndex: DescriptorBlockIndex,
				ResolveFlags: ResolveFlags,
				ResolvePair: ResolvePair,
				CopyPair: CopyPair,
				UploadPair: UploadPair,
				MovePair: MovePair,
				PipelineStatistics: PipelineStatistics,
				RenderCommonObjectPool: RenderCommonObjectPool,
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
				get PipelineType () { return PipelineType; },
				get SubpassCapabilities () { return SubpassCapabilities; },
				PipelineCapabilities: PipelineCapabilities,
				packRGBE: packRGBE,
				setEditorPipelineSettings: setEditorPipelineSettings,
				getEditorPipelineSettings: getEditorPipelineSettings,
				forceResizeAllWindows: forceResizeAllWindows,
				defaultWindowResize: defaultWindowResize,
				dispatchResizeEvents: dispatchResizeEvents,
				INVALID_ID: INVALID_ID,
				enableEffectImport: enableEffectImport,
				createCustomPipeline: createCustomPipeline,
				customPipelineBuilderMap: customPipelineBuilderMap,
				setCustomPipeline: setCustomPipeline,
				getCustomPipeline: getCustomPipeline,
				init: init,
				destroy: destroy,
				getPassID: getPassID,
				getSubpassID: getSubpassID,
				getPhaseID: getPhaseID,
				completePhaseName: completePhaseName
			});
			exports('rendering', rendering);

			legacyCC.rendering = rendering;

		})
	};
}));
