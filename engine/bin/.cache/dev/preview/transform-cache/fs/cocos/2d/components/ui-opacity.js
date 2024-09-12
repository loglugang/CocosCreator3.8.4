System.register("q-bundled:///fs/cocos/2d/components/ui-opacity.js", ["../../core/data/decorators/index.js", "../../../../virtual/internal%253Aconstants.js", "../../scene-graph/component.js", "../../core/index.js", "../framework/ui-renderer.js", "../../scene-graph/node-event.js"], function (_export, _context) {
  "use strict";

  var ccclass, disallowMultiple, editable, executeInEditMode, executionOrder, help, menu, serializable, tooltip, EDITOR_NOT_IN_PREVIEW, JSB, Component, clamp, UIRenderer, NodeEventType, _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _initializer, UIOpacity;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _createForOfIteratorHelperLoose(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (it) return (it = it.call(o)).next.bind(it); if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; return function () { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
  function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
  function _applyDecoratedInitializer(target, property, decorators, initializer) {
    return decorators.slice().reverse().reduce(function (decoratedInitializer, decorator) {
      return decorator(target, property, decoratedInitializer) || decoratedInitializer;
    }, initializer);
  }
  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }
  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }
  return {
    setters: [function (_coreDataDecoratorsIndexJs) {
      ccclass = _coreDataDecoratorsIndexJs.ccclass;
      disallowMultiple = _coreDataDecoratorsIndexJs.disallowMultiple;
      editable = _coreDataDecoratorsIndexJs.editable;
      executeInEditMode = _coreDataDecoratorsIndexJs.executeInEditMode;
      executionOrder = _coreDataDecoratorsIndexJs.executionOrder;
      help = _coreDataDecoratorsIndexJs.help;
      menu = _coreDataDecoratorsIndexJs.menu;
      serializable = _coreDataDecoratorsIndexJs.serializable;
      tooltip = _coreDataDecoratorsIndexJs.tooltip;
    }, function (_virtualInternal253AconstantsJs) {
      EDITOR_NOT_IN_PREVIEW = _virtualInternal253AconstantsJs.EDITOR_NOT_IN_PREVIEW;
      JSB = _virtualInternal253AconstantsJs.JSB;
    }, function (_sceneGraphComponentJs) {
      Component = _sceneGraphComponentJs.Component;
    }, function (_coreIndexJs) {
      clamp = _coreIndexJs.clamp;
    }, function (_frameworkUiRendererJs) {
      UIRenderer = _frameworkUiRendererJs.UIRenderer;
    }, function (_sceneGraphNodeEventJs) {
      NodeEventType = _sceneGraphNodeEventJs.NodeEventType;
    }],
    execute: function () {
      /**
       * @en
       * Set the UI transparency component.
       * This component can be used to influence subsequent render nodes.
       * Nodes that already have a rendering component can modify the alpha channel of color directly.
       *
       * @zh
       * UI 透明度设置组件。可以通过该组件设置透明度来影响后续的渲染节点。已经带有渲染组件的节点可以直接修改 color 的 alpha 通道。
       */
      _export("UIOpacity", UIOpacity = (_dec = ccclass('cc.UIOpacity'), _dec2 = help('i18n:cc.UIOpacity'), _dec3 = executionOrder(110), _dec4 = menu('UI/UIOpacity'), _dec5 = tooltip('i18n:UIOpacity.opacity'), _dec(_class = _dec2(_class = _dec3(_class = _dec4(_class = executeInEditMode(_class = disallowMultiple(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(UIOpacity, _Component);
        function UIOpacity() {
          var _this;
          _this = _Component.call(this) || this;
          /**
           * @en
           * The parent node's opacity.
           *
           * @zh
           * 父节点的opacity。
           */
          _this._parentOpacity = 1.0;
          _this._opacity = _initializer && _initializer();
          return _this;
        }
        var _proto = UIOpacity.prototype;
        _proto.setEntityLocalOpacityDirtyRecursively = function setEntityLocalOpacityDirtyRecursively(dirty) {
          if (JSB) {
            // const render = this.node._uiProps.uiComp as UIRenderer;
            // if (render) {
            //     render.setEntityOpacity(this.node._uiProps.localOpacity);
            // }
            // UIRenderer.setEntityColorDirtyRecursively(this.node, dirty);

            UIOpacity.setEntityLocalOpacityDirtyRecursively(this.node, dirty, 1, false);
          }
        }

        /**
         * @en
         * Recursively sets localopacity.
         *
         * @zh
         * 递归设置localopacity。
         *
         * @param node @en recursive node.
         *             @zh 递归的节点。
         * @param dirty @en Is the color dirty.
         *              @zh color是否dirty。
         * @param parentOpacity @en The parent node's opacity.
         *                      @zh 父节点的opacity。
         * @param stopRecursiveIfHasOpacity @en Stop recursion if UiOpacity component exists.
         *                                  @zh 如果存在UiOpacity组件则停止递归。
         */;
        UIOpacity.setEntityLocalOpacityDirtyRecursively = function setEntityLocalOpacityDirtyRecursively(node, dirty, parentOpacity, stopRecursiveIfHasOpacity) {
          if (!node.isValid) {
            // Since children might be destroyed before the parent,
            // we should add protecting condition when executing recursion downwards.
            return;
          }
          var uiOp = node.getComponent(UIOpacity);
          if (uiOp && stopRecursiveIfHasOpacity) {
            // Because it's possible that UiOpacity components are handled by themselves (at onEnable or onDisable)
            uiOp._parentOpacity = parentOpacity;
            return;
          }

          // If the node has never been activated, then node._uiProps.uiComp won't be set.
          // We need to check if the UIRenderer exists or not.
          var render = node._uiProps.uiComp;
          if (!render) {
            render = node.getComponent(UIRenderer);
          }
          if (render && render.color) {
            // exclude UIMeshRenderer which has not color
            render.renderEntity.colorDirty = dirty;
            if (uiOp) {
              uiOp._parentOpacity = parentOpacity;
              render.renderEntity.localOpacity = parentOpacity * uiOp.opacity / 255;
            } else {
              // there is a just UIRenderer but no UIOpacity on the node, we should just transport the parentOpacity to the node.
              render.renderEntity.localOpacity = parentOpacity;
            }
            render.node._uiProps.localOpacity = render.renderEntity.localOpacity;
            //No need for recursion here. Because it doesn't affect the capacity of the child nodes.
            return;
          }
          if (uiOp) {
            // there is a just UIOpacity but no UIRenderer on the node.
            // we should transport the interrupt opacity downward
            uiOp._parentOpacity = parentOpacity;
            parentOpacity = parentOpacity * uiOp.opacity / 255;
          }
          var children = node.children;
          for (var i = 0, len = children.length; i < len; ++i) {
            UIOpacity.setEntityLocalOpacityDirtyRecursively(children[i], dirty || parentOpacity < 1, parentOpacity, stopRecursiveIfHasOpacity);
          }
        };
        _proto._getParentOpacity = function _getParentOpacity(node) {
          if (node == null || !node.isValid) {
            return 1;
          }
          var render = node._uiProps.uiComp;
          var uiOp = node.getComponent(UIOpacity);
          if (render && render.color) {
            return 1;
          }
          if (uiOp) {
            return uiOp._parentOpacity * (uiOp._opacity / 255);
          }
          return this._getParentOpacity(node.getParent());
        };
        _proto._parentChanged = function _parentChanged() {
          var parent = this.node.getParent();
          var opacity = 1;
          if (parent) {
            this._parentOpacity = this._getParentOpacity(parent);
            opacity = this._parentOpacity;
          }
          UIOpacity.setEntityLocalOpacityDirtyRecursively(this.node, true, opacity, false);
        };
        _proto._setEntityLocalOpacityRecursively = function _setEntityLocalOpacityRecursively(opacity) {
          // Because JSB's localOpacity value is present in the renderEntity, but non-JSB's are not.
          if (!JSB) {
            return;
          }
          var render = this.node._uiProps.uiComp;
          if (render && render.color) {
            // exclude UIMeshRenderer which has not color
            render.renderEntity.colorDirty = true;
            render.renderEntity.localOpacity = opacity;
            render.node._uiProps.localOpacity = opacity;
            return;
          }
          // The current node is not recursive, only the child nodes are recursive.
          for (var _iterator = _createForOfIteratorHelperLoose(this.node.children), _step; !(_step = _iterator()).done;) {
            var child = _step.value;
            UIOpacity.setEntityLocalOpacityDirtyRecursively(child, true, opacity, true);
          }
        };
        _proto.onEnable = function onEnable() {
          this.node.on(NodeEventType.PARENT_CHANGED, this._parentChanged, this);
          this.node._uiProps.localOpacity = this._parentOpacity * this._opacity / 255;
          this._setEntityLocalOpacityRecursively(this.node._uiProps.localOpacity);
        };
        _proto.onDisable = function onDisable() {
          this.node.off(NodeEventType.PARENT_CHANGED, this._parentChanged, this);
          this.node._uiProps.localOpacity = 1;
          this._setEntityLocalOpacityRecursively(this.node._uiProps.localOpacity);
        };
        _createClass(UIOpacity, [{
          key: "opacity",
          get:
          /**
           * @en
           * The transparency value of the impact.
           *
           * @zh
           * 透明度。
           */
          function get() {
            return this._opacity;
          },
          set: function set(value) {
            var _this2 = this;
            if (this._opacity === value) {
              return;
            }
            value = clamp(value, 0, 255);
            this._opacity = value;
            this.node._uiProps.localOpacity = value / 255;
            this.setEntityLocalOpacityDirtyRecursively(true);
            if (EDITOR_NOT_IN_PREVIEW) {
              setTimeout(function () {
                EditorExtends.Node.emit('change', _this2.node.uuid, _this2.node);
              }, 200);
            }
          }
        }]);
        return UIOpacity;
      }(Component), (_applyDecoratedDescriptor(_class2.prototype, "opacity", [editable, _dec5], Object.getOwnPropertyDescriptor(_class2.prototype, "opacity"), _class2.prototype), _initializer = _applyDecoratedInitializer(_class2.prototype, "_opacity", [serializable], function () {
        return 255;
      })), _class2)) || _class) || _class) || _class) || _class) || _class) || _class));
    }
  };
});