System.register(['./define-92868f6c.js', './director-f112e67f.js'], (function (exports) {
    'use strict';
    return {
        setters: [function () {}, function () {}],
        execute: (function () {

            const InstancedBuffer = exports('I', nr.InstancedBuffer);
            const PipelineStateManager = exports('P', nr.PipelineStateManager);
            let getOrCreatePipelineState = nr.PipelineStateManager.getOrCreatePipelineState;
            nr.PipelineStateManager.getOrCreatePipelineState = function (device, pass, shader, renderPass, ia) {
              return getOrCreatePipelineState(pass, shader, renderPass, ia);
            };

        })
    };
}));
