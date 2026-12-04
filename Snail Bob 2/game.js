function ImagesPreloader() {
  (this.loadedImages = {}),
    (this.data = null),
    (this.endCallback = null),
    (this.processCallback = null),
    (this.minProgressVal = 0),
    (this.maxProgressVal = 100),
    (this.wait = Utils.proxy(this.wait, this));
}
function SoundsPreloader(t, e, i) {
  (this.sounds = t),
    (this.endCallback = e),
    (this.progressCallback = i),
    (this.loadedCount = 0),
    (this.minProgressVal = 0),
    (this.maxProgressVal = 100);
}
function Asset(t, e, i, n, o, a) {
  (this.name = t + ""),
    (this.src = e + ""),
    (this.width = i),
    (this.height = n),
    (this.frames = o),
    (this.layers = a),
    (this.bitmap = null),
    (this.object = null),
    (this.ready = !(!this.width || !this.height)),
    (this.spriteClass = null);
}
function AssetsLibrary(t, e, i) {
  (this.path = "images"),
    (this.scale = 1),
    (this.items = {}),
    (this.bitmaps = {}),
    (this.loaded = !1),
    (this.onload = null),
    (this.onloadprogress = null),
    (this.spriteClass = Sprite),
    (this.onLoadHandler = Utils.proxy(this.onLoadHandler, this)),
    (this.onLoadProgressHandler = Utils.proxy(
      this.onLoadProgressHandler,
      this
    )),
    this.init(t, e),
    this.addAssets(i);
}
function Vector(t, e) {
  "undefined" == typeof t && (t = 0),
    (this.x = t),
    "undefined" == typeof e && (e = 0),
    (this.y = e);
}
function Rectangle(t, e, i, n, o) {
  (this.center = new Vector(t, e)),
    (this.width = i),
    (this.height = n),
    (this.angle = o),
    (this.vertices = []),
    (this.AABB = []),
    this.refreshVertices();
}
function EventsProxy() {
  this.eventsListeners = [];
}
function Tween(t, e, i, n, o, a) {
  if (
    (Utils.callSuperConstructor(Tween, this),
    "object" != typeof t && (t = null),
    t)
  ) {
    if ("undefined" == typeof t[e])
      throw new Error('Trying to tween undefined property "' + e + '"');
    if (isNaN(t[e])) throw new Error("Tweened value can not be " + typeof t[e]);
  } else if (isNaN(e)) throw new Error("Tweened value can not be " + typeof e);
  "function" != typeof a && (a = Easing.linear.easeIn),
    (this.obj = t),
    (this.prop = e),
    (this.start = i),
    (this.end = n),
    (this.duration = ~~o),
    (this.callback = a),
    (this.playing = !1),
    (this._pos = -1),
    (this.autoRewind = !1),
    (this.newly = !0),
    (this.eventsListeners = []);
}
function DisplayObjectContainer() {
  Utils.callSuperConstructor(DisplayObjectContainer, this),
    (this.objects = []),
    (this.anchor = { x: 0, y: 0 });
}
function DisplayObject() {
  Utils.callSuperConstructor(DisplayObject, this);
}
function Graphics() {
  Utils.callSuperConstructor(Graphics, this);
}
function Sprite(t, e, i, n, o) {
  Utils.callSuperConstructor(Sprite, this),
    (this.offset = { left: 0, top: 0 }),
    (this.width = e),
    (this.height = i),
    (this.totalFrames = Math.max(1, ~~n)),
    this.totalFrames <= 1 && (this.animated = !1),
    (this.totalLayers = Math.max(1, ~~o)),
    (this.bitmap = t),
    (this.changeFrameDelay = Sprite.CHANGE_FRAME_DELAY),
    (this.cacheBitmap = Sprite.CACHE_BITMAPS);
}
function TransformFilter(t) {
  if ("function" != typeof t) throw new Error("Invalid filter");
  (this.filter = t), (this.sprite = null);
}
function StageTimer(t, e, i) {
  Utils.callSuperConstructor(StageTimer, this),
    (this.repeat = i),
    (this.initialTimeout = e),
    (this.timeout = e),
    (this.onend = t),
    (this.destroy = !1),
    (this.newly = !0),
    (this.paused = !1);
}
function Stage(t, e, i) {
  Utils.callSuperConstructor(Stage, this),
    (this.canvas = null),
    t && (this.canvas = "string" == typeof t ? document.getElementById(t) : t),
    (this.backgroundCanvas = null),
    (this.needToRebuildBack = !1),
    (this.screenWidth = e),
    (this.screenHeight = i),
    (this.viewport = { x: 0, y: 0 }),
    (this.buffer = null),
    (this.buffer = document.createElement("canvas")),
    (this.buffer.width = e * Utils.globalScale),
    (this.buffer.height = i * Utils.globalScale),
    (this.transformBuffer = null),
    (this.transformBuffer = document.createElement("canvas")),
    (this.transformBuffer.width = e * Utils.globalScale),
    (this.transformBuffer.height = i * Utils.globalScale),
    (this.delay = 40),
    (this.started = !1),
    (this.fps = 0),
    (this.lastFPS = 0),
    (this.showFPS = !1),
    (this.pixelClickEvent = !1),
    (this.pixelMouseUpEvent = !1),
    (this.pixelMouseDownEvent = !1),
    (this.pixelMouseMoveEvent = !1),
    (this.ceilSizes = !1),
    (this.tmMain = null),
    (this.tmFPS = null),
    (this.clearLock = !1),
    (this.allowDebugDrawing = !1),
    (this.allowStaticDebugDrawing = !1),
    (this.drawBackAlways =
      Utils.mobileCheckBrokenAndroid() ||
      (!Utils.detectMobileBrowser() && Utils.isChrome())),
    (this.tweens = []),
    (this.timers = []),
    (this.eventsListeners = []),
    (this.lastTick = 0),
    (this.inputController = null),
    (this.inputListeners = null),
    (this.onpretick = null),
    (this.onprerender = null),
    (this.onposttick = null),
    (this.onmousedown = null),
    (this.onmouseup = null),
    (this.onclick = null),
    (this.oncontextmenu = null),
    (this.onmousemove = null),
    this.canvas && this.addInputListeners(this.canvas),
    (this.tick = Utils.proxy(this.tick, this)),
    (this.clearFPS = Utils.proxy(this.clearFPS, this)),
    (this.stage = this),
    (this.drawScene = this.render);
}
function box2DCreateWorld(t) {
  var e,
    i = new b2AABB();
  return (
    i.minVertex.Set(-1e3, -1e3),
    i.maxVertex.Set(1e3, 1e3),
    (e = "undefined" != typeof t ? new b2Vec2(0, t) : new b2Vec2(0, 300)),
    new b2World(i, e, !0)
  );
}
function box2DCreateGround(t, e, i) {
  var n = new b2BoxDef();
  n.extents.Set(1e4, 50), (n.restitution = e ? e : 0.2);
  var o = new b2BodyDef();
  o.AddShape(n), o.position.Set(-500, i ? i : 480);
  var a = t.CreateBody(o);
  return (a.bodyDef = o), a;
}
function box2DCreateCircle(t, e, i, n, o, a, r, s, l) {
  "undefined" == typeof a && (a = !0);
  var c = new b2CircleDef();
  a ||
    ((c.density = r ? r : 0.8),
    (c.restitution = s ? s : 0.1),
    (c.friction = l ? l : 3)),
    (c.radius = n);
  var h = new b2BodyDef();
  (h.rotation = o), h.AddShape(c), h.position.Set(e, i);
  var m = t.CreateBody(h);
  return (m.bodyDef = h), m;
}
function box2DCreateBox(t, e, i, n, o, a, r, s, l, c) {
  "undefined" == typeof r && (r = !0);
  var h = new b2BoxDef();
  r ||
    ((h.density = s ? s : 1),
    (h.restitution = l ? l : 0.2),
    (h.friction = c ? c : 0.3)),
    h.extents.Set(n, o);
  var m = new b2BodyDef();
  (m.rotation = a), m.AddShape(h), m.position.Set(e, i);
  var p = t.CreateBody(m);
  return (p.bodyDef = m), p;
}
function box2DCreatePoly(t, e, i, n, o, a, r, s, l) {
  var c = new b2BodyDef();
  c.rotation = o;
  for (var h = 0; h < n.length; h++) {
    var m = n[h],
      p = new b2PolyDef();
    a ||
      ((p.density = r ? r : 1),
      (p.restitution = s ? s : 0.2),
      (p.friction = l ? l : 0.3)),
      (p.vertexCount = m.length);
    for (var u = 0; u < m.length; u++) p.vertices[u].Set(m[u][0], m[u][1]);
    c.AddShape(p);
  }
  c.position.Set(e, i);
  var d = t.CreateBody(c);
  return (d.bodyDef = c), d;
}
function box2DCreateRevoluteJoint(t, e, i, n, o) {
  var a = new b2RevoluteJointDef();
  return (
    (a.body1 = e),
    (a.body2 = i),
    (a.anchorPoint = n),
    (a.collideConnected = !0),
    o && ((a.motorSpeed = o), (a.motorTorque = 5e8), (a.enableMotor = !0)),
    t.CreateJoint(a)
  );
}
function box2DCreateDistanceJoint(t, e, i, n, o) {
  var a = new b2DistanceJointDef();
  return (
    (a.body1 = e),
    (a.body2 = i),
    (a.anchorPoint1 = n),
    (a.anchorPoint2 = o),
    (a.collideConnected = !0),
    t.CreateJoint(a)
  );
}
function box2DCreatePrismaticJoint(t, e, i, n, o) {
  var a = new b2PrismaticJointDef();
  return (
    a.anchorPoint.Set(n.x, n.y),
    (a.body1 = e),
    (a.body2 = i),
    a.axis.Set(0, 1),
    o && ((a.motorSpeed = o), (a.motorForce = 1e5), (a.enableMotor = !0)),
    t.CreateJoint(a)
  );
}
function $A(t) {
  if (!t) return [];
  if (t.toArray) return t.toArray();
  for (var e = t.length || 0, i = new Array(e); e--; ) i[e] = t[e];
  return i;
}
function drawWorld(t, e) {
  for (var i = t.m_jointList; i; i = i.m_next) drawJoint(t, i, e);
  for (var n = t.m_bodyList; n; n = n.m_next)
    for (var o = n.GetShapeList(); null != o; o = o.GetNext()) drawShape(o, e);
}
function drawJoint(t, e, i, n) {
  var o = e.m_body1,
    a = e.m_body2,
    r = o.m_position,
    s = a.m_position,
    l = e.GetAnchor1(),
    c = e.GetAnchor2();
  switch ((n || (n = "#00f"), e.m_type)) {
    case b2Joint.e_distanceJoint:
      i.drawLine(l.x, l.y, c.x, c.y, 1, n);
      break;
    case b2Joint.e_pulleyJoint:
      break;
    default:
      o == t.m_groundBody
        ? i.drawLine(l.x, l.y, s.x, s.y, 1, n)
        : a == t.m_groundBody
        ? i.drawLine(l.x, l.y, r.x, r.y, 1, n)
        : (i.drawLine(r.x, r.y, l.x, l.y, 1, n),
          i.drawLine(l.x, l.y, s.x, s.y, 1, n),
          i.drawLine(s.x, s.y, c.x, c.y, 1, n));
  }
}
function drawShape(t, e) {
  switch (t.m_type) {
    case b2Shape.e_circleShape:
      for (
        var i = "#33f",
          n = t,
          o = n.m_position,
          a = n.m_radius,
          r = 16,
          s = 0,
          l = (2 * Math.PI) / r,
          c = o.x + a,
          h = o.y,
          m = 0;
        r > m;
        m++
      ) {
        var p = new b2Vec2(a * Math.cos(s), a * Math.sin(s)),
          u = b2Math.AddVV(o, p);
        e.drawLine(c, h, u.x, u.y, 1, i), (c = u.x), (h = u.y), (s += l);
      }
      e.drawLine(c, h, o.x + a, o.y, 1, i);
      var d = n.m_R.col1,
        y = new b2Vec2(o.x + a * d.x, o.y + a * d.y);
      e.drawLine(o.x, o.y, y.x, y.y, 1, i);
      break;
    case b2Shape.e_polyShape:
      for (
        var b = t,
          _ = b2Math.AddVV(
            b.m_position,
            b2Math.b2MulMV(b.m_R, b.m_vertices[0])
          ),
          c = _.x,
          h = _.y,
          m = 0;
        m < b.m_vertexCount;
        m++
      ) {
        var u = b2Math.AddVV(
          b.m_position,
          b2Math.b2MulMV(b.m_R, b.m_vertices[m])
        );
        e.drawLine(c, h, u.x, u.y, 1, "#fff"), (c = u.x), (h = u.y);
      }
      e.drawLine(c, h, _.x, _.y, 1, "#fff");
  }
}
function SimpleText(t, e, i, n) {
  (this.font = t),
    (this.x = 0),
    (this.y = 0),
    (this.width = e),
    (this.height = i),
    (this.align = SimpleText.ALIGN_LEFT),
    (this.rotation = 0),
    (this.charSpacing = 0),
    (this.scale = 1),
    (this.opacity = 1),
    (this["static"] = !1),
    (this.charMap = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]),
    (this.charWidth = []),
    (this.sprites = []),
    (this.text = ""),
    (this.stage = window.stage),
    (this.parent = window.stage),
    (this.ALIGN_LEFT = SimpleText.ALIGN_LEFT),
    (this.ALIGN_RIGHT = SimpleText.ALIGN_RIGHT),
    (this.ALIGN_CENTER = SimpleText.ALIGN_CENTER),
    (this.ignoreViewport = n);
}
function AudioPlayer() {
  (this.volume = 1),
    (this.disabled = !1),
    (this.basePath = ""),
    (this.mp3Support = !0),
    (this.delayPlay = !1),
    (this.audioWrapper = null),
    (this.locked = !1),
    (this.busy = !1),
    (this.startPlayTime = 0),
    (this.onend = null),
    (this.controlPlay = Utils.proxy(this.controlPlay, this));
}
function AudioMixer(t, e) {
  (this.singleChannelMode = !1), (this.channels = []), this.init(t, e);
}
function Animation(t, e, i) {
  (this.obj = t),
    (this.sequence = e),
    (this.currentAnimation = -1),
    (this.currentTweens = []),
    (this.ended = !1),
    (this.startTimer = null),
    (this.endTimer = null),
    (this.playNext = Utils.proxy(this.playNext, this)),
    (this.play = Utils.proxy(this.play, this)),
    (this.onfinish = i);
}
function SpritesGroup(t) {
  (this.stage = t),
    (this.x = 0),
    (this.y = 0),
    (this.rotation = 0),
    (this.scaleX = 1),
    (this.scaleY = 1),
    (this.opacity = 1),
    (this.sprites = []),
    t.addEventListener("pretick", Utils.proxy(this.update, this));
}
function TilesSprite(t, e, i, n, o, a) {
  TilesSprite.superclass.constructor.call(this, t, e, i, o, a),
    (this.framesCount = n),
    (this.animated = n > 1),
    this.addEventListener("changeframe", TilesSprite.changeStep),
    this.addEventListener("prerender", TilesSprite.sync);
}
function spritesSync(t) {
  var e = new Vector(-t.target.syncX, -t.target.syncY);
  e.rotate(-t.target.rotation), (t.target.x += e.x), (t.target.y += e.y);
}
function getObjectByInfo(t) {
  for (var e = [], i = 0, n = stage.objects.length; n > i; i++)
    stage.objects[i].info == t && e.push(stage.objects[i]);
  return 1 == e.length ? e[0] : e;
}
function getObjectByCustomInfo(t) {
  for (var e = 0, i = stage.objects.length; i > e; e++)
    if (stage.objects[e].custom == t) return stage.objects[e];
  return {};
}
function attachMouseEvents() {
  (this.onmouseover = function (t) {
    gameState !== STATE_VICTORY &&
      gameState !== STATE_GAME_OVER &&
      t.target.gotoAndStop(1);
  }),
    (this.onmouseout = function (t) {
      gameState !== STATE_VICTORY &&
        gameState !== STATE_GAME_OVER &&
        t.target.gotoAndStop(0);
    }),
    (this.onmousedown = function (t) {
      gameState !== STATE_VICTORY &&
        gameState !== STATE_GAME_OVER &&
        t.target.gotoAndStop(2);
    }),
    (this.onmouseup = function (t) {
      gameState !== STATE_VICTORY &&
        gameState !== STATE_GAME_OVER &&
        t.target.gotoAndStop(1);
    });
}
function checkIfBobOnLift(t) {
  var e = field.bob;
  return stage.hitTest(e, t)
    ? e.y > t.y
      ? !1
      : t.x - t.width / 2 <= e.x && t.x + t.width / 2 >= e.x
      ? !0
      : void 0
    : !1;
}
function turnBob(t) {
  var e = field.bob;
  stage.hitTest(e, t) &&
    ((e.blockClick = !0),
    "hide" != e.state && e.forceSleep(),
    (e.direction = "right" == e.direction ? "left" : "right"),
    "hide" == e.state
      ? (e.changeState("BobHideTurn"), e.BobHideTurn.gotoAndPlay(0))
      : (e.changeState("BobTurns"), e.BobTurns.gotoAndPlay(0)));
}
function processSlider(t) {
  var e = field.bob,
    i = addBobState("BobTurns", 47, 561 / 14, 14);
  (i.scaleX = -1),
    (i.onenterframe = function (t) {
      13 == t.target.currentFrame &&
        t.target.animated &&
        (e.forceWakeUp(), t.target.stop(), setStateAfterTurn());
    });
  var n = addBobState("BobHideTurn", 56, 36, 14);
  (n.scaleX = -1),
    (n.onenterframe = function (t) {
      13 == t.target.currentFrame &&
        t.target.animated &&
        (t.target.stop(), setStateAfterTurn());
    });
  var o = this;
  addHint.call(o, o.x, o.y),
    (o["static"] = !0),
    (o.onclick = function () {
      o.locked ||
        "show" == e.state ||
        e.blockClick ||
        (isSoundOn && mixer.play("baraban_turn"),
        (o.locked = !0),
        "left" == e.direction
          ? (t.gotoAndPlay(0),
            (t.onenterframe = function (e) {
              13 == e.target.currentFrame &&
                (e.target.gotoAndStop(0),
                (o.locked = !1),
                (t.onenterframe = null));
            }),
            turnBob(t))
          : (t.rewindAndStop(13),
            (t.onenterframe = function (e) {
              0 == e.target.currentFrame &&
                (e.target.stop(), (o.locked = !1), (t.onenterframe = null));
            }),
            turnBob(t)));
    });
}
function setStateAfterTurn() {
  var t = field.bob;
  if ("BobHideTurn" == t.state) var e = "hide";
  else var e = 1 == t.selectedSpeed ? "walk" : "run";
  t.changeState(e),
    stage.setTimeout(function () {
      t.blockClick = !1;
    }, Math.ceil(0.4 * fps));
}
function rotateHandler(t, e, i) {
  function n() {
    o &&
      (stage.setTimeout(function () {
        s.sprite.setStatic(!0), i && i.setStatic(!0);
      }, 1),
      stage.clearInterval(r),
      (o = !1));
  }
  var o,
    a,
    r,
    s = this,
    l = (field.bob, s.GetCenterPosition());
  (t.onmousedown = function () {
    if (
      gameState == STATE_GAME &&
      (t.gotoAndStop(2), -1 != t.custom.indexOf("left") && (a = !0), !o)
    ) {
      var c = s.GetRotation();
      (a && e >= c) ||
        (!a && c >= e) ||
        ((o = !0),
        s.sprite.setStatic(!1),
        i && i.setStatic(!1),
        (r = stage.setInterval(function () {
          var t = s.GetRotation();
          a ? (t -= 0.05) : (t += 0.05),
            s.SetCenterPosition(l, t),
            ((a && e >= t) || (!a && t >= e)) && n();
        }, 1)));
    }
  }),
    (t.onmouseup = function (t) {
      gameState == STATE_GAME && (t.target.gotoAndStop(1), n());
    }),
    (t.onmouseout = function (t) {
      gameState == STATE_GAME && (t.target.gotoAndStop(0), n());
    });
}
function moveMechanism(t, e) {
  var i = this;
  i.onclick = function () {
    isSoundOn && mixer.play("snd_lever_double", !1),
      i.setStatic(!1),
      i.gotoAndPlay(0),
      (i.onenterframe = function (t) {
        var e = t.target;
        5 == e.currentFrame &&
          (e.gotoAndStop(5), e.hint.removeHint(), e.setStatic(!0));
      }),
      t.setStatic(!1),
      t.gotoAndPlay(0),
      e.box2dBody.WakeUp(),
      (i.onclick = null);
  };
}
function moveBridgeMouseDown(t, e, i, n, o) {
  function a() {
    r &&
      (o &&
        stage.setTimeout(function () {
          c.sprite.setStatic(!0), i && i.setStatic(!0), n && n.setStatic(!0);
        }, 1),
      stage.clearInterval(l),
      (r = !1));
  }
  {
    var r,
      s,
      l,
      c = this;
    field.bob, c.GetCenterPosition();
  }
  (t.onmousedown = function (h) {
    if (!r && gameState == STATE_GAME) {
      h.target.gotoAndStop(2), -1 != t.custom.indexOf("left") && (s = !0);
      var m = c.GetCenterPosition();
      (s && m.x <= e) ||
        (!s && m.x >= e) ||
        ((r = !0),
        o &&
          (c.sprite.setStatic(!1), i && i.setStatic(!1), n && n.setStatic(!1)),
        (l = stage.setInterval(function () {
          var t = c.GetCenterPosition();
          s ? (t.x -= 4) : (t.x += 4),
            c.SetOriginPosition(t, 0),
            ((s && t.x <= e) || (!s && t.x >= e)) && a();
        }, 1)));
    }
  }),
    (t.onmouseup = function (t) {
      gameState == STATE_GAME && (t.target.gotoAndStop(1), a());
    }),
    (t.onmouseout = function (t) {
      gameState == STATE_GAME && (t.target.gotoAndStop(0), a());
    });
}
function moveBridge(t, e, i, n, o, a) {
  var r = t.box2dBody,
    s = r.GetCenterPosition(),
    l = field.bob;
  (!i && s[e] < t.restrict[0]) ||
    (i && s[e] > t.restrict[1]) ||
    (stage.clearInterval(t["int"]),
    t.setStatic(!1),
    o && o.setStatic(!1),
    (t["int"] = stage.setInterval(function () {
      var s = r.GetCenterPosition();
      if (
        (i ? (s[e] += n ? n : 2) : (s[e] -= n ? n : 2),
        r.SetOriginPosition(s, 0),
        "y" == e &&
          l.x > t.x - t.width / 2 &&
          l.x < t.x + t.width / 2 &&
          stage.hitTest(l, t))
      ) {
        var c = l.box2dBody.GetCenterPosition();
        i ? (c.y += n ? n : 2) : (c.y -= n ? n : 2),
          l.box2dBody.SetOriginPosition(c, 0);
      }
      ((!i && s[e] < t.restrict[0]) || (i && s[e] > t.restrict[1])) &&
        (stage.setTimeout(function () {
          t.setStatic(!0), o && o.setStatic(!0), a && a();
        }, 2),
        stage.clearInterval(t["int"]));
    }, 1)));
}
function trapHandler(t) {
  function e(e) {
    var i = e.target;
    i.setStatic(!1),
      i.cover.setStatic(!1),
      (i.onclick = null),
      i.play(),
      isSoundOn && mixer.play("lever"),
      isSoundOn && mixer.play("bridge2"),
      (t.hitBobAction = null);
    var n = stage.createTween(
      t,
      "x",
      t.x,
      t.x - 68,
      Math.floor(0.5 * fps),
      Easing.linear.easeIn
    );
    (n.onfinish = function () {
      t.setStatic(!0);
    }),
      n.play();
  }
  var i = this;
  (i.scaleX = -1),
    (i.onenterframe = leverOnenterframe),
    (i.onclick = e),
    (t.onenterframe = function (t) {
      var e = t.target;
      8 == e.currentFrame && e.stop();
    }),
    (t.hitBobAction = function () {
      var e = field.bob;
      e.blockClick ||
        ((e.blockClick = !0),
        (i.onclick = null),
        i.hint.removeHint(),
        stage.setTimeout(function () {
          isSoundOn && mixer.play("trap"),
            t.play(),
            e.changeState("inTrap"),
            e.inTrap.gotoAndPlay(0),
            e.box2dBody.SetCenterPosition(new b2Vec2(t.x + 60, t.y - 15), 0),
            e.box2dBody.Freeze();
        }, Math.floor(fps / 4)));
    });
}
function moveLift(t) {
  var e,
    i,
    n = this.box2dBody,
    o = field.bob.box2dBody,
    a = this;
  switch (
    (moveLift["int"] && stage.clearInterval(moveLift["int"]),
    this.setStatic(!1),
    this.cover.setStatic(!1),
    t)
  ) {
    case "up":
      moveLift["int"] = stage.setInterval(function () {
        (e = n.GetCenterPosition()),
          (e.y -= 2),
          n.SetCenterPosition(e, 0),
          checkIfBobOnLift(a) &&
            ((i = o.GetCenterPosition()),
            (i.y -= 1),
            o.SetCenterPosition(i, 0)),
          e.y <= 200 &&
            (stage.clearInterval(moveLift["int"]),
            stage.setTimeout(function () {
              a.setStatic(!0), a.cover.setStatic(!0);
            }, 1));
      }, 1);
      break;
    case "down":
      moveLift["int"] = stage.setInterval(function () {
        (e = n.GetCenterPosition()),
          (e.y += 2),
          n.SetCenterPosition(e, 0),
          e.y >= 246 &&
            (isSoundOn && mixer.play("lvl2_lift"),
            stage.clearInterval(moveLift["int"]),
            stage.setTimeout(function () {
              a.setStatic(!0), a.cover.setStatic(!0);
            }, 1));
      }, 1);
      break;
    default:
      console.log("unknown direction");
  }
}
function punch(t, e, i) {
  var n = this;
  (t.onenterframe = function (t) {
    var e = t.target;
    e.currentFrame == e.totalFrames - 1 && e.gotoAndStop(0);
  }),
    (n.onclick = function (n) {
      if (0 === t.currentFrame) {
        if ((t.play(), isSoundOn && mixer.play("spring"), 20 == currentLevel)) {
          if (((e = levelsScripts[19].present), !e)) return;
          "button_spring1" == n.target.custom &&
            (levelsScripts[19].buttonCatch.block = !1);
        }
        if (stage.hitTest(t, e)) {
          var o = Math.ceil((getDistance(t, e) - 24) / 7);
          stage.setTimeout(function () {
            if (
              (e.box2dBody.WakeUp(),
              e.box2dBody.ApplyImpulse(i, e.box2dBody.GetCenterPosition()),
              e == field.bob)
            ) {
              field.cancelSpeed = !0;
              var t = 10,
                n = stage.setInterval(function () {
                  var i = e.box2dBody.GetLinearVelocity();
                  i.x < 20
                    ? (stage.clearInterval(n), (field.cancelSpeed = !1))
                    : ((t += 1), (i.x -= t));
                }, 1);
            }
          }, o);
        }
      }
    });
}
function ifBobShocked(t) {
  var e = field.bob;
  !e.isShocked &&
    stage.hitTest(t, e) &&
    ((e.isShocked = !0),
    (e.blockClick = !0),
    isSoundOn && mixer.play("bob_angel"),
    stage.setTimeout(function () {
      isSoundOn && mixer.play("electricity"), e.forceSleep(), (e.speed = 0);
      var t = e.box2dBody.GetCenterPosition();
      (t.y = t.y - 20),
        e.box2dBody.SetCenterPosition(t, 0),
        e.box2dBody.Freeze(),
        console.log("shock!!"),
        e.changeState("shocked"),
        e.shocked.gotoAndPlay(0);
    }, fps / 4));
}
function createRope(t, e, i) {
  var n = [];
  if (11 != currentLevel) var o = findObject("rope_lvl7");
  else var o = findObject("rope_lvl11");
  o.density = i;
  for (var a, r = 0; t > r; r++) {
    if (11 != currentLevel) {
      o.density -= i / 50;
      var s = createObject(
          { type: "rope_lvl7", x: e.x, y: e.y + 4 * r, rotation: 0 },
          o
        ),
        l = { x: s.x, y: s.y - 3 };
    } else {
      o.density -= i / 27;
      var s = createObject(
          { type: "rope_lvl11", x: e.x, y: e.y + 13 * r, rotation: 0 },
          o
        ),
        l = { x: s.x, y: s.y - 6.5 };
    }
    if ((s.setZIndex(1), n.push(s), 0 == r)) {
      var c = box2DCreateCircle(
        world,
        s.x,
        s.y - (11 != currentLevel ? 2 : 11),
        1,
        1,
        !0,
        1,
        0,
        0
      );
      a = c;
    } else var c = n[r - 1].box2dBody;
    box2DCreateRevoluteJoint(world, c, s.box2dBody, l),
      box2DCreateDistanceJoint(
        world,
        c,
        s.box2dBody,
        { x: l.x, y: l.y - 1 },
        { x: l.x, y: l.y + 1 }
      );
  }
  return { ropes: n, begin: a };
}
function addStateBobGrowl() {
  var t = 0,
    e = addBobState("BobGrowl", 50, 42, 15);
  e.onenterframe = function (e) {
    var i = field.bob;
    if (
      (isSoundOn &&
        !i.soundPlayed &&
        e.target.animated &&
        (mixer.play("bobGrowl"), (i.soundPlayed = !0)),
      e.target.animated && (i.blockClick = !0),
      14 == e.target.currentFrame && e.target.animated)
    )
      if (1 > t) e.target.gotoAndPlay(0), t++;
      else {
        e.target.stop(), i.isAsleep && i.forceWakeUp();
        var n = 1 == i.selectedSpeed ? "walk" : "run";
        i.changeState(n),
          i[n].gotoAndPlay(0),
          (i.soundPlayed = !1),
          (i.blockClick = !1);
      }
  };
}
function addStateBobFlatten() {
  var t = addBobState("BobFlatten", 78, 44, 16);
  (t.onenterframe = function (t) {
    !field.bob.flatten &&
      t.target.animated &&
      (isSoundOn && mixer.play("bobFlatten"), (field.bob.flatten = !0)),
      15 == t.target.currentFrame &&
        t.target.animated &&
        (t.target.stop(), showGameOverScreen());
  }),
    (t.animDelay = 1),
    t.setZIndex(15);
}
function bobFalls() {
  if (!field.bob.falls) {
    isSoundOn && mixer.play("bobFalls");
    var t = field.bob;
    (t[t.state].opacity = 0), (t.falls = !0);
    var e = new Sprite(bitmaps.BobFall1, 50, 174, 5);
    (e.x = t.x),
      (e.y = t.y - 40),
      (e.animDelay = 1),
      e.setZIndex(15),
      stage.addChild(e),
      stage.setTimeout(function () {
        (e.bitmap = bitmaps.BobFall2),
          stage.setTimeout(function () {
            (e.bitmap = bitmaps.BobFall3),
              stage.setTimeout(function () {
                (e.destroy = !0), stage.setTimeout(showGameOverScreen, fps / 2);
              }, 4 * e.animDelay);
          }, 5 * e.animDelay - 1);
      }, 5 * e.animDelay - 1),
      stage
        .createTween(
          e,
          "y",
          e.y,
          e.y + 170,
          13 * e.animDelay,
          Easing.sine.easeIn
        )
        .play();
  }
}
function addStateBobShocked() {
  var t = addBobState("shocked", 94, 102, 4),
    e = 0;
  (t.onenterframe = function (t) {
    if (
      2 == t.target.currentFrame &&
      (3 > e ? (e++, t.target.gotoAndPlay(1)) : t.target.gotoAndPlay(3),
      3 == t.target.currentFrame)
    ) {
      (t.target.opacity = 0),
        t.target.stop(),
        field.bob.changeState("shocked2"),
        field.bob.shocked2.gotoAndPlay(0),
        (t.target.onenterframe = null);
      var i = new Sprite(bitmaps.spirit, 75, 100);
      (i.x = t.target.x), (i.y = t.target.y), stage.addChild(i);
      var n = stage.createTween(
        i,
        "y",
        t.target.y,
        -50,
        1.5 * fps,
        Easing.linear.easeIn
      );
      n.play(), (n.onfinish = showGameOverScreen);
    }
  }),
    (shocked2 = addBobState("shocked2", 94, 102, 7)),
    (shocked2.onenterframe = function (t) {
      6 == t.target.currentFrame && t.target.stop(0);
    }),
    (shocked2.animDelay = 3);
}
function bobBurns(t) {
  var e = field.bob;
  if (!e.onFire) {
    isSoundOn && mixer.play("bobOnFire"),
      (e.onclick = null),
      (e.onFire = !0),
      (e.blockClick = !0),
      (e[e.state].visible = !1),
      e.box2dBody.Freeze();
    var i = new Sprite(bitmaps.BobBurn, 50, 52, 7);
    i.setPosition(e.x, e.y - 7),
      (i.animDelay = 2),
      i.setZIndex(15),
      (i.onenterframe = function (e) {
        6 == e.target.currentFrame &&
          e.target.animated &&
          (e.target.stop(),
          t &&
            stage.setTimeout(function () {
              t.destroy = !0;
            }, 10));
      }),
      stage.addChild(i);
    var n = new Sprite(bitmaps.BobBurnAnimMc2, 60, 42, 15);
    (n.x = e.x), (n.y = e.y + 3), (n.animDelay = 2), stage.addChild(n);
    var o = stage.createTween(
      n,
      "x",
      n.x,
      510,
      (fps / 250) * (510 - n.x),
      Easing.linear.easeIn
    );
    stage.setTimeout(function () {
      o.play();
    }, 2 * n.animDelay),
      (o.onfinish = showGameOverScreen);
  }
}
function addStateBobFly() {
  var t = field.bob,
    e = addBobState("fly", 50, 50, 18);
  (e.animDelay = 1),
    e.setZIndex(15),
    (e.onenterframe = function (i) {
      if (
        (12 != i.target.currentFrame || e.stopFly || i.target.gotoAndPlay(5),
        17 == i.target.currentFrame)
      ) {
        var n =
          "hide" == t.selectedState
            ? "hide"
            : 1 == t.selectedSpeed
            ? "walk"
            : "run";
        t.changeState(n),
          t[n].gotoAndPlay(0),
          "hide" == n &&
            stage.setTimeout(function () {
              isSoundOn && mixer.play("bob_hideshell");
            }, 2 * t.hide.animDelay),
          (t.blockClick = !1),
          (e.stopFly = !1),
          e.gotoAndStop(0);
      }
    });
}
function addStateBobInTrap() {
  var t = (field.bob, addBobState("inTrap", 52, 64, 13));
  (t.animDelay = 1),
    t.setZIndex(1),
    (t.onenterframe = function (t) {
      12 == t.target.currentFrame && (t.target.stop(), showGameOverScreen());
    });
}
function startLoad() {
  var t = Utils.getMobileScreenResolution(LANDSCAPE_MODE);
  1 == GET.debug && (t = Utils.getScaleScreenResolution(1, LANDSCAPE_MODE)),
    "gamedistribution" == ExternalAPI.type &&
      (t = Utils.getScaleScreenResolution(2, LANDSCAPE_MODE)),
    (Utils.globalScale = t.scale);
  var e = [1.5],
    i = [1],
    n = [1];
  if (window.innerWidth > window.innerHeight)
    var o = window.innerWidth / window.innerHeight;
  else var o = window.innerHeight / window.innerWidth;
  for (var a, r = 1e5, s = -1, l = 0; l < e.length - 1; l++)
    (a = Math.abs(o - e[l])), r > a && ((r = a), (s = l));
  (s = 0),
    (screenWidthCoef = i[s]),
    (screenHeightCoef = n[s]),
    (screenWidthRatioPos = s),
    (t.width = Math.round(t.width * screenWidthCoef)),
    (t.height = Math.round(t.height * screenHeightCoef)),
    Utils.createLayout(document.getElementById("main_container"), t),
    Utils.addEventListener("fitlayout", function () {
      stage &&
        (stage.drawScene(document.getElementById("screen")), buildBackground());
    }),
    Utils.addEventListener("lockscreen", function () {
      stage && stage.started && stage.stop();
    }),
    Utils.addEventListener("unlockscreen", function () {
      stage && !stage.started && stage.start();
    }),
    Utils.mobileHideAddressBar(),
    1 != GET.debug && Utils.checkOrientation(LANDSCAPE_MODE);
  for (
    var c = new ImagesPreloader(),
      h = [],
      m = Utils.imagesRoot + "/" + Utils.globalScale + "/",
      l = 0;
    l < objects.length;
    l++
  )
    h.push({ name: objects[l].name, src: m + objects[l].image });
  h.push({ name: "hourglass", src: m + "hourglass.png" }),
    h.push({ name: "LevelsMap", src: m + "menu/LevelsMap.jpg" }),
    h.push({ name: "Lvl_locked", src: m + "menu/Lvl_locked.png" }),
    h.push({ name: "LvlN", src: m + "menu/LvlN.png" }),
    h.push({ name: "numb", src: m + "menu/numb.png" }),
    h.push({ name: "bobMenu", src: m + "menu/bobMenu.png" }),
    h.push({ name: "credits", src: m + "menu/credits.png" }),
    h.push({ name: "menuBack", src: m + "menu/menuBack.jpg" }),
    h.push({ name: "moreGames", src: m + "menu/moreGames.png" }),
    h.push({ name: "play", src: m + "menu/play.png" }),
    h.push({ name: "intro", src: m + "menu/intro.png" }),
    h.push({ name: "soundButton", src: m + "menu/soundButton.png" }),
    h.push({ name: "num_lvl_map_up", src: m + "menu/num_lvl_map_up.png" }),
    h.push({ name: "score_num", src: m + "menu/score_num.png" }),
    h.push({ name: "menu_btn", src: m + "menu/menu_btn.png" }),
    h.push({ name: "fly_menu", src: m + "menu/fly_menu.png" }),
    h.push({ name: "bob1", src: m + "menu/bob1.png" }),
    h.push({ name: "transporant", src: m + "menu/transporant.png" }),
    h.push({ name: "splashBack", src: m + "menu/splashBack.jpg" }),
    h.push({ name: "play_splash", src: m + "menu/play_splash.png" }),
    h.push({ name: "logoMenu", src: m + "menu/logoMenu.png" }),
    h.push({ name: "auth1", src: m + "credits/auth1.png" }),
    h.push({ name: "auth2", src: m + "credits/auth2.png" }),
    h.push({ name: "close_credits", src: m + "credits/close_credits.png" }),
    h.push({ name: "credits_back", src: m + "credits/credits_back.png" }),
    h.push({ name: "play_credits", src: m + "credits/play_credits.png" }),
    h.push({ name: "lvl_numbs", src: m + "ingame/lvl_numbs.png" }),
    h.push({ name: "Lvl", src: m + "ingame/Lvl.png" }),
    h.push({ name: "SpeedBob", src: m + "ingame/SpeedBob.png" }),
    h.push({ name: "SpeedFastBtn", src: m + "ingame/SpeedFastBtn.png" }),
    h.push({
      name: "SspeedStandardBtn",
      src: m + "ingame/SspeedStandardBtn.png",
    }),
    h.push({
      name: "SpeedIndicatorMc",
      src: m + "ingame/SpeedIndicatorMc.png",
    }),
    h.push({ name: "PanelSpeed", src: m + "ingame/PanelSpeed.png" }),
    h.push({ name: "lvlMapIngame", src: m + "ingame/lvlMapIngame.png" }),
    h.push({ name: "restartIngame", src: m + "ingame/restartIngame.png" }),
    h.push({ name: "score", src: m + "ingame/score.png" }),
    h.push({
      name: "score_num_ingame",
      src: m + "ingame/score_num_ingame.png",
    }),
    h.push({ name: "BobGo", src: m + "BobGo.png" }),
    h.push({ name: "BobRun", src: m + "BobRun.png" }),
    h.push({ name: "BobShow", src: m + "BobShow.png" }),
    h.push({ name: "BobHide", src: m + "BobHide.png" }),
    h.push({ name: "backTube1", src: m + "backTube1.png" }),
    h.push({ name: "backTube2", src: m + "backTube2.png" }),
    h.push({ name: "LVL_map", src: m + "LVL_map.png" }),
    h.push({ name: "WalkthroughButton", src: m + "WalkthroughButton.png" }),
    h.push({ name: "NextLeveButton", src: m + "NextLeveButton.png" }),
    h.push({ name: "TryAgainButton", src: m + "TryAgainButton.png" }),
    h.push({ name: "PanelLevelComplete", src: m + "PanelLevelComplete.png" }),
    h.push({ name: "GameOver", src: m + "GameOver.png" }),
    h.push({ name: "hint", src: m + "Hint.png" }),
    h.push({ name: "fly", src: m + "fly.png" }),
    h.push({ name: "inTrap", src: m + "bobtrapmovie2.png" }),
    h.push({ name: "BobTurns", src: m + "BobTurns.png" }),
    h.push({ name: "BobHideTurn", src: m + "BobHideTurn.png" }),
    h.push({ name: "BobGrowl", src: m + "BobGrowl.png" }),
    h.push({ name: "BobFall1", src: m + "BobFall1.png" }),
    h.push({ name: "BobFall2", src: m + "BobFall2.png" }),
    h.push({ name: "BobFall3", src: m + "BobFall3.png" }),
    h.push({ name: "BobFlatten", src: m + "BobFlattenAnimMc.png" }),
    h.push({ name: "BobBurn", src: m + "BobBurnAnimMc1.png" }),
    h.push({ name: "BobBurnAnimMc2", src: m + "BobBurnAnimMc2.png" }),
    h.push({ name: "logoCleared", src: m + "logoCleared.png" }),
    h.push({ name: "for_lvls", src: m + "for_lvls.png" }),
    h.push({ name: "btn", src: m + "btn.png" }),
    h.push({ name: "shocked", src: m + "electroshock1.png" }),
    h.push({ name: "shocked2", src: m + "electroshock2.png" }),
    h.push({ name: "spirit", src: m + "spirit.png" }),
    h.push({ name: "caterpillar_move2", src: m + "caterpillar_move2.png" }),
    h.push({ name: "levelCompleteNum", src: m + "levelCompleteNum.png" }),
    h.push({ name: "LevelCompleteBobs", src: m + "LevelCompleteBobs.png" }),
    h.push({ name: "tap_to_continue", src: m + "tap_to_continue.png" }),
    h.push({ name: "Splash_Image", src: m + "Splash_Image.png" }),
    h.push({ name: "SkipBtnMc", src: m + "comics/SkipBtnMc.png" });
  for (var l = 1; 8 > l; l++)
    h.push({ name: "comics" + l, src: m + "comics/comics" + l + ".jpg" });
  h.push({ name: "finalBack", src: m + "final/finalBack.jpg" }),
    h.push({
      name: "caterpilars_final",
      src: m + "final/caterpilars_final.png",
    }),
    h.push({ name: "dima_final", src: m + "final/dima_final.png" }),
    h.push({ name: "fedor_final", src: m + "final/fedor_final.png" }),
    h.push({ name: "fly_final", src: m + "final/fly_final.png" }),
    h.push({ name: "grandpa_final", src: m + "final/grandpa_final.png" }),
    h.push({ name: "igor_final", src: m + "final/igor_final.png" }),
    h.push({
      name: "transporant_final",
      src: m + "final/transporant_final.png",
    }),
    h.push({ name: "woodpecker_final", src: m + "final/woodpecker_final.png" }),
    h.push({ name: "ant_final", src: m + "final/ant_final.png" }),
    h.push({
      name: "game_complete_final",
      src: m + "final/game_complete_final.png",
    }),
    h.push({ name: "thanks_final", src: m + "final/thanks_final.png" }),
    h.push({
      name: "total_score_final",
      src: m + "final/total_score_final.png",
    }),
    h.push({ name: "numb_final", src: m + "final/numb_final.png" });
  for (var l = 0; l < levels.length; l++)
    h.push({
      name: "Lvl" + (l + 1) + "_back",
      src:
        m +
        "levels/" +
        (10 > l + 1 ? "0" + (l + 1) : l + 1) +
        "/Lvl" +
        (l + 1) +
        "_back.jpg",
    });
  h.push({ name: "cooked", src: m + "levels/02/cooked.png" }),
    h.push({ name: "Lift_Mask", src: m + "levels/02/Lift_Mask.png" }),
    h.push({ name: "Glad1", src: m + "levels/02/Glad1.png" }),
    h.push({ name: "Glad2", src: m + "levels/02/Glad2.png" }),
    h.push({ name: "Sad1", src: m + "levels/02/Sad1.png" }),
    h.push({ name: "Sad2", src: m + "levels/02/Sad2.png" }),
    h.push({
      name: "look_at_terminator",
      src: m + "levels/03/look_at_terminator.png",
    }),
    h.push({
      name: "terminator_attack",
      src: m + "levels/03/terminator_attack.png",
    }),
    h.push({
      name: "terminator_fight",
      src: m + "levels/03/terminator_fight.png",
    }),
    h.push({
      name: "terminator_move",
      src: m + "levels/03/terminator_move.png",
    }),
    h.push({ name: "terminator_die", src: m + "levels/03/terminator_die.png" }),
    h.push({
      name: "textOfTerminator",
      src: m + "levels/03/textOfTerminator.png",
    }),
    h.push({ name: "fire_anim_test", src: m + "levels/05/fire_anim_test.png" }),
    h.push({ name: "fire_lvl5", src: m + "levels/05/fire_lvl5.png" }),
    h.push({
      name: "caterpillar_blow1",
      src: m + "levels/06/caterpillar_blow1.png",
    }),
    h.push({
      name: "caterpillar_blow2",
      src: m + "levels/06/caterpillar_blow2.png",
    }),
    h.push({
      name: "caterpillar_blow3",
      src: m + "levels/06/caterpillar_blow3.png",
    }),
    h.push({
      name: "caterpillar_eat2",
      src: m + "levels/06/caterpillar_eat2.png",
    }),
    h.push({ name: "bobAfraid", src: m + "levels/08/bobAfraid.png" }),
    h.push({ name: "bobBurns_tiles", src: m + "levels/09/bobBurns_tiles.png" }),
    h.push({ name: "bobSquashed", src: m + "levels/11/bobSquashed.png" }),
    h.push({ name: "bobSquashed2", src: m + "levels/11/bobSquashed2.png" }),
    h.push({ name: "ball2", src: m + "levels/12/ball2.png" }),
    h.push({ name: "ball3", src: m + "levels/12/ball3.png" }),
    h.push({ name: "ball4", src: m + "levels/12/ball4.png" }),
    h.push({ name: "ball5", src: m + "levels/12/ball5.png" }),
    h.push({ name: "dima2", src: m + "levels/14/dima2.png" }),
    h.push({ name: "igor2", src: m + "levels/14/igor2.png" }),
    h.push({ name: "jeka2", src: m + "levels/14/jeka2.png" }),
    h.push({ name: "jeka3", src: m + "levels/14/jeka3.png" }),
    h.push({ name: "jeka4", src: m + "levels/14/jeka4.png" }),
    h.push({ name: "hunter2", src: m + "levels/15/hunter2.png" }),
    h.push({ name: "hunter3", src: m + "levels/15/hunter3.png" }),
    h.push({ name: "bobWounded", src: m + "levels/15/bobWounded.png" }),
    h.push({ name: "bobUfo", src: m + "levels/16/bobUfo.png" }),
    h.push({ name: "shutter2", src: m + "levels/17/shutter2.png" }),
    h.push({
      name: "caterpillar_eat1",
      src: m + "levels/17/caterpillar_eat1.png",
    });
  for (var l = 2; 7 >= l; l++)
    h.push({
      name: "woodpecker" + l,
      src: m + "levels/18/woodpecker" + l + ".png",
    });
  h.push({ name: "bobMonster", src: m + "levels/19/bobMonster.png" }),
    h.push({ name: "bobMonster2", src: m + "levels/19/bobMonster2.png" }),
    h.push({ name: "bobSurprised", src: m + "levels/19/bobSurprised.png" }),
    h.push({ name: "bobWinks", src: m + "levels/20/bobHappy.png" }),
    h.push({ name: "grandpaAngry", src: m + "levels/20/grandpaAngry.png" }),
    h.push({ name: "grandpaAngry2", src: m + "levels/20/grandpaAngry2.png" }),
    h.push({ name: "grandpaHappy", src: m + "levels/20/grandpaHappy.png" }),
    h.push({
      name: "present_thoughts",
      src: m + "levels/20/present_thoughts.png",
    }),
    processImagesLoad(c, h);
}
function processImagesLoad(t, e) {
  (t.maxProgressVal = 50), t.load(e, loadImagesEnd, Utils.showLoadProgress);
}
function loadImagesEnd(t) {
  bitmaps = t;
  var e = [],
    i = "Music/";
  e.push(i + "background_music"),
    isWebAudioSupport &&
      (e.push(i + "ball"),
      e.push(i + "baraban_turn"),
      e.push(i + "bob_angel"),
      e.push(i + "bobFalls"),
      e.push(i + "bobFlatten"),
      e.push(i + "bobGrowl"),
      e.push(i + "bobMonster"),
      e.push(i + "bobOnFire"),
      e.push(i + "bobWounded_15lvl"),
      e.push(i + "bridge1"),
      e.push(i + "bridge2"),
      e.push(i + "button"),
      e.push(i + "button2"),
      e.push(i + "button3"),
      e.push(i + "caterpillar_eat"),
      e.push(i + "dima"),
      e.push(i + "electricity"),
      e.push(i + "fan_off"),
      e.push(i + "fan_on"),
      e.push(i + "game_victory"),
      e.push(i + "hunter_shot"),
      e.push(i + "igor"),
      e.push(i + "lever"),
      e.push(i + "lvl11_dart"),
      e.push(i + "lvl12_crane"),
      e.push(i + "lvl15_rotate_wheel"),
      e.push(i + "lvl16_ufo_bye_bye"),
      e.push(i + "lvl19_water"),
      e.push(i + "lvl2_boiler"),
      e.push(i + "lvl2_lift"),
      e.push(i + "lvl20_no"),
      e.push(i + "lvl3_dzin"),
      e.push(i + "lvl4_antiant"),
      e.push(i + "lvl4_bridges"),
      e.push(i + "lvl5_fireball"),
      e.push(i + "lvl17_caterpillar"),
      e.push(i + "lvl17_shutter"),
      e.push(i + "lvl8_skeleton"),
      e.push(i + "lvl20_catcher"),
      e.push(i + "magnet_on"),
      e.push(i + "oops"),
      e.push(i + "punch"),
      e.push(i + "saw"),
      e.push(i + "speed1"),
      e.push(i + "speed2"),
      e.push(i + "spring"),
      e.push(i + "teleport"),
      e.push(i + "terminator_fight"),
      e.push(i + "trap"),
      e.push(i + "ufo_takes"),
      e.push(i + "woodpecker"),
      e.push(i + "lvl3_doors"),
      e.push(i + "lvl3_terminator_appear"),
      e.push(i + "fire"),
      e.push(i + "bob_hideshell"),
      e.push(i + "bob_outshell"),
      e.push(i + "caterpillar_happy"),
      e.push(i + "caterpillar_sad"),
      e.push(i + "grandfather_gift"),
      e.push(i + "final"),
      e.push(i + "bob_skeleton"),
      e.push(i + "ComicsMusic1")),
    processSoundsLoad(e);
}
function processSoundsLoad(t) {
  var e = new SoundsPreloader(t, loadSoundsEnd, Utils.showLoadProgress);
  (e.maxProgressVal = 50), (e.minProgressVal = 50), e.load();
}
function loadSoundsEnd() {
  (document.getElementById("progress_container").style.display = "none"),
    (document.getElementById("screen_container").style.display = "block"),
    (document.getElementById("screen_background_container").style.display =
      "block"),
    getLevelsScores(),
    2 == parseInt(Utils.getCookie("snail_bob_sound"))
      ? ((isMusicOn = !1), (isSoundOn = !1))
      : ((isMusicOn = !0), (isSoundOn = !0)),
    isWebAudioSupport || (isSoundOn = !1),
    1 != GET.debug && addSpilgames();
}
function showSplashLogo() {
  function t(t) {
    (t.target.onclick = null),
      (n["static"] = !1),
      (n.destroy = !0),
      buildBackground();
    var e = new Sprite(null, 1, 15);
    (e.x = 105), (e.y = 200), (e.fillColor = "#bb4a00"), stage.addChild(e);
    var i = stage.setInterval(function () {
      (e.width += 4),
        (e.x += 2),
        e.width >= 300 &&
          (stage.clearInterval(i), (gameState = STATE_SPLASH), createScene());
    }, 1);
  }
  var e = new Sprite(null, 480, 320);
  (e.x = 240),
    (e.y = 160),
    (e.fillColor = "#fff"),
    (e["static"] = !0),
    (e.onclick = t),
    stage.addChild(e);
  var i = new Sprite(bitmaps.Splash_Image, 351, 130);
  (i.x = 240),
    (i.y = 120),
    (i.onclick = showMoreGames),
    (i["static"] = !0),
    stage.addChild(i);
  var n = new Sprite(bitmaps.tap_to_continue, 175, 18);
  (n.x = 240), (n.y = 250), (n["static"] = !0), stage.addChild(n);
}
function showSplash() {
  var t = new Sprite(bitmaps.splashBack, 480, 320);
  (t.x = 240), (t.y = 160), (t["static"] = !0), stage.addChild(t);
  var e = new Sprite(bitmaps.play_splash, 104, 38, 3);
  (e.x = 230),
    (e.y = 230),
    e.stop(),
    (e.onclick = function () {
      (mixer = new AudioMixer("Music", 7)),
        isMusicOn && mixer.play("background_music", !0, !0, 0),
        (gameState = STATE_MENU),
        ExternalAPI.exec("postInit", createScene) || createScene();
    }),
    stage.addChild(e),
    attachMouseEvents.call(e);
  var i = new Sprite(bitmaps.bobMenu, 52, 58, 12);
  (i.x = 230), (i.y = 65), (i.animDelay = 2), stage.addChild(i);
  var i = new Sprite(bitmaps.bob1, 88, 95);
  (i.x = 60), (i.y = 260), (i.onclick = loadSnailBob1), stage.addChild(i);
  var i = new Sprite(bitmaps.transporant, 120, 50, 19);
  (i.x = 65), (i.y = 195), (i.onclick = loadSnailBob1), stage.addChild(i);
}
function getStageCenter() {
  return stage.screenWidth / 2;
}
function getStageHeightCenter() {
  return stage.screenHeight / 2;
}
function createScene() {
  switch ((createStage(), gameState)) {
    case STATE_SPLASH_LOGO:
      showSplashLogo();
      break;
    case STATE_SPLASH:
      showSplash();
      break;
    case STATE_MENU:
      showMenu();
      break;
    case STATE_SELECT_LEVEL:
      showLevelSelect();
      break;
    case STATE_COMICS:
      showComics();
  }
  buildBackground(), stage.start();
}
function showFinalScreen() {
  function t() {
    var t = new Sprite(bitmaps.game_complete_final, 198, 37);
    (t.x = -100), (t.y = 30), stage.addChild(t);
    var e = stage.createTween(t, "x", t.x, 240, fps, Easing.quartic.easeOut),
      t = new Sprite(bitmaps.thanks_final, 220, 34);
    (t.x = 590), (t.y = 70), stage.addChild(t);
    var i = stage.createTween(t, "x", t.x, 240, fps, Easing.quartic.easeOut),
      n = new SpritesGroup(stage);
    (n.x = -150), (n.y = 110);
    var o = new Sprite(bitmaps.total_score_final, 263, 45);
    (o.gx = 0), (o.gy = 0), n.addChild(o, !0);
    var a = getTotalLevelsScores(),
      r = new SimpleText(bitmaps.numb_final, 22, 24);
    (r.align = r.ALIGN_LEFT),
      (r.x = 55),
      (r.y = 1),
      r.write(a),
      r.addToGroup(n);
    var s = stage.createTween(n, "x", n.x, 240, fps, Easing.quartic.easeOut),
      l = new Sprite(bitmaps.menu_btn, 84, 50);
    (l.x = 500),
      (l.y = 300),
      (l.rotation = -Math.PI / 2),
      (l.onclick = function () {
        (gameState = STATE_MENU),
          createScene(),
          isMusicOn &&
            (mixer.stop(0), mixer.play("background_music", !0, !0, 0));
      }),
      stage.addChild(l),
      (e.onfinish = function () {
        i.play();
      }),
      (i.onfinish = function () {
        s.play();
      }),
      (s.onfinish = function () {
        var t = stage.setInterval(function () {
          var e = new Vector(-130, -20);
          (l.rotation += 0.1),
            e.rotate(-l.rotation),
            (l.x = 470 + e.x),
            (l.y = 170 + e.y),
            l.rotation >= -0.1 && stage.clearInterval(t);
        }, 1);
      }),
      e.play();
  }
  function e(t, e, i, o, a, r) {
    var s = new Sprite(bitmaps[t], e, i, o);
    return (s.gx = a), (s.gy = r), (s.animDelay = 2), n.addChild(s, !0), s;
  }
  function i(t, i, n) {
    var o = e("fly_final", 22, 22, 6, t, i);
    (o.animDelay = 1), n && (o.gscaleX = -1);
    var a = stage.createTween(
        o,
        "gy",
        i,
        i + 2.5,
        5 * l.animDelay,
        Easing.linear.easeIn
      ),
      r = stage.createTween(
        o,
        "gy",
        i + 2.5,
        i,
        6 * l.animDelay - 1,
        Easing.linear.easeIn
      );
    (a.onfinish = r.play), (r.onfinish = a.play), a.play();
  }
  isMusicOn &&
    (mixer.stop(0),
    stage.setTimeout(function () {
      mixer.play("final", !0, !0, 0);
    }, Math.floor(fps / 3)));
  var n = new SpritesGroup(stage);
  (n.x = 240), (n.y = -160);
  var o = new Sprite(bitmaps.finalBack, 480, 320);
  (o.gx = 0), (o.gy = 0), n.addChild(o, !0);
  var a = new TilesSprite(bitmaps.grandpa_final, 210, 114, 31, 8, 2);
  (a.gx = 25),
    (a.gy = 40),
    (a.scaleX = -1),
    (a.animDelay = 2),
    (a.onenterframe = function (e) {
      var i = e.target;
      30 == i.currentFrameX &&
        (i.gotoAndPlay(19), i.tweensCreated || ((i.tweensCreated = !0), t()));
    }),
    a.stop(),
    n.addChild(a, !0);
  var r = e("woodpecker_final", 50, 82, 11, -65, 35);
  (r.gscaleX = -1), (r.grotation = 0.3);
  var s = e("ant_final", 23, 32, 1, -33.5, 46.5);
  e("fedor_final", 72, 56, 12, -60, 52),
    e("caterpilars_final", 68, 56, 11, -80, 52),
    e("dima_final", 64, 52, 11, -100, 30),
    e("igor_final", 64, 54, 11, -105, 52);
  var l = e("transporant_final", 122, 32, 11, -23.5, 6);
  i(-53, -5), i(6.5, -1, !0);
  var c = stage.createTween(n, "y", n.y, 160, fps, Easing.circular.easeOut);
  (c.onfinish = function () {
    for (var t = 0; t < stage.objects.length; t++)
      -1 === stage.objects[t].bitmap.src.indexOf("final") &&
        (stage.objects[t].destroy = !0);
    (o["static"] = !0), (s["static"] = !0), a.play(), buildBackground();
  }),
    c.play(),
    ExternalAPI.exec("showAds");
}
function showComics() {
  mixer.stop(0), isMusicOn && mixer.play("ComicsMusic1", !1, !0, 0);
  var t = new Sprite(null, 480, 320);
  (t.x = 240),
    (t.y = 160),
    (t.fillColor = "#fff"),
    (t["static"] = !0),
    stage.addChild(t),
    createComix(1);
  var e = new Sprite(bitmaps.SkipBtnMc, 86, 50);
  (e.x = 440),
    (e.y = 25),
    (e.opacity = 0),
    (e.onclick = skip),
    stage.addChild(e),
    e.fadeTo(1, 1.5 * fps, Easing.exponential.easeIn),
    ExternalAPI.exec("setSpilLogoPosition", "right", "bottom");
}
function skip() {
  return (
    mixer.stop(0),
    isMusicOn && mixer.play("background_music", !0, !0, 0),
    firstLevel
      ? (prepareLevel(),
        (firstLevel = !1),
        void ExternalAPI.exec("levelStarted"))
      : ((gameState = STATE_MENU), void createScene())
  );
}
function createComix(t) {
  var e = new Sprite(bitmaps["comics" + t], 480, 320);
  (e.x = 720), (e.y = 160), e.setZIndex(1), stage.addChild(e);
  var i = Math.floor(2.7 * fps),
    n = stage.createTween(e, "x", 720, 240, i, Easing.exponential.easeOut),
    o = stage.createTween(e, "x", 240, -240, i, Easing.exponential.easeOut);
  n.play(),
    (n.onfinish = function () {
      t++,
        t > 7 && stage.setTimeout(skip, 1.5 * fps),
        stage.setTimeout(function () {
          createComix(t), o.play();
        }, fps);
    }),
    (o.onfinish = function () {
      e.destroy = !0;
    });
}
function debugDraw() {
  return gameState == STATE_GAME && showDebugDraw
    ? void (world && drawWorld(world, stage))
    : !1;
}
function startLevel(t, e) {
  createStage(),
    (field = new GameField()),
    field.init(t, e),
    buildBackground(),
    stage.start();
}
function step() {
  field.bob.synchPosition(),
    "fly" != field.bob.state &&
      !field.cancelSpeed &&
      field.bob.box2dBody.GetContactList() &&
      (field.bob.box2dBody.m_linearVelocity.x = field.bob.speed),
    checkIfWin();
}
function mainLoop() {
  gameState == STATE_GAME &&
    (field.rebuildBack && ((field.rebuildBack = !1), buildBackground()),
    world.Step(1 / (2 * fps), 1),
    world.Step(1 / (2 * fps), 1),
    step(),
    stage.box2dSync(world));
}
function showLevelSelect() {
  function t(t, e) {
    if (levelsScores[a - 1] < 0) var i = bitmaps.Lvl_locked;
    else var i = bitmaps.LvlN;
    var n = new Sprite(i, 37, 36);
    if (
      ((n.x = t),
      (n.y = e),
      (n["static"] = !0),
      (n.index = a + 1),
      (n.onmousedown = function (t) {
        return t.target.index - 1 == 0 || levelsScores[t.target.index - 2] >= 0
          ? ((currentLevel = t.target.index),
            1 !== currentLevel
              ? (stage.setTimeout(prepareLevel, Math.floor(fps / 4)),
                ExternalAPI.exec("levelStarted"))
              : ((gameState = STATE_COMICS), createScene(), (firstLevel = !0)),
            !1)
          : void 0;
      }),
      stage.addChild(n),
      levelsScores[a] >= 0)
    ) {
      var o = new SimpleText(bitmaps.num_lvl_map_up, 5, 6);
      (o.align = o.ALIGN_CENTER),
        (o.x = t),
        (o.y = e - 10),
        (o["static"] = !0),
        o.write(levelsScores[a]);
    }
    if (0 == a || levelsScores[a - 1] >= 0) {
      var s = new SimpleText(bitmaps.numb, 15, 16);
      (s.align = s.ALIGN_CENTER),
        (s.x = n.x),
        (s.y = n.y + 2),
        (s["static"] = !0),
        s.write(a + 1);
    }
    if (a == r) {
      var l = new Sprite(bitmaps.present, 31, 39);
      (l.x = n.x - 20),
        (l.y = n.y + 10),
        (l.scaleX = 0.5),
        (l.scaleY = 0.5),
        (l["static"] = !0),
        stage.addChild(l);
    }
    a++;
  }
  function e(t, e, i) {
    var n = new Sprite(bitmaps.fly_menu, 31, 30, 3);
    (n.x = 2), (n.y = e), (n.scaleX = 0.6), (n.scaleY = 0.6);
    var o = 0;
    (n.onenterframe = function (n) {
      var a = n.target;
      i ? (o -= 0.3) : (o += 0.3);
      var r = new Vector(2, 0);
      r.rotate(-o), (a.x = t + r.x), (a.y = e + r.y);
    }),
      i && (n.scaleX *= -1),
      stage.addChild(n);
  }
  var i = new Sprite(bitmaps.LevelsMap, 480, 320);
  i.setPosition(getStageCenter(), getStageHeightCenter()),
    (i["static"] = !0),
    stage.addChild(i);
  var n = getTotalLevelsScores(),
    o = new SimpleText(bitmaps.score_num, 12, 16);
  (o.align = o.ALIGN_CENTER),
    (o.x = 296),
    (o.y = 17),
    (o["static"] = !0),
    o.write(n);
  for (var a = 0; a < levels.length; a++)
    if (levelsScores[a] < 0 || a == levels.length - 1) {
      var r = a;
      break;
    }
  var a = 0;
  t(100, 70),
    t(145, 105),
    t(200, 128),
    t(250, 110),
    t(310, 95),
    t(415, 80),
    t(425, 165),
    t(325, 155),
    t(260, 175),
    t(180, 185),
    t(125, 165),
    t(70, 150),
    t(45, 190),
    t(60, 240),
    t(113, 255),
    t(165, 250),
    t(220, 250),
    t(270, 240),
    t(325, 215),
    t(365, 250);
  var s = new Sprite(bitmaps.menu_btn, 84, 50);
  (s.x = 38),
    (s.y = 300),
    (s["static"] = !0),
    (s.onclick = function () {
      (gameState = STATE_MENU), createScene();
    }),
    stage.addChild(s),
    (s = new Sprite(bitmaps.soundButton, 46, 46, 2)),
    (s.x = 421),
    (s.y = 305),
    s.gotoAndStop(isMusicOn ? 0 : 1),
    (s.onclick = toggleSound),
    stage.addChild(s),
    e(123, 45),
    e(213, 90, !0),
    e(340, 60, !0),
    ExternalAPI.exec("setSpilLogoPosition", "right", "top");
}
function getLevelsScores() {
  levelsScores = [];
  var t = Utils.getCookie("snail_bob2_levels_scores") + "";
  "null" != t && (levelsScores = t.split(","));
  for (var e = 0; e < levels.length; e++)
    levelsScores[e] || (levelsScores[e] = -1), (levelsScores[e] *= 1);
}
function saveLevelsScores() {
  Utils.setCookie("snail_bob2_levels_scores", levelsScores.join(","));
}
function getTotalLevelsScores() {
  var t = MobileAPI.exec("getScore");
  if (t) return t;
  for (var e = 0, i = 0; i < levels.length; i++)
    levelsScores[i] >= 0 && (e += levelsScores[i]);
  return e;
}
function showMenu() {
  var t = new Sprite(bitmaps.menuBack, 480, 320);
  t.setPosition(getStageCenter(), getStageHeightCenter()),
    (t["static"] = !0),
    stage.addChild(t);
  var e = new Sprite(bitmaps.play, 94, 38, 3);
  (e.x = 230),
    (e.y = 135),
    e.stop(),
    (e.onclick = function () {
      gameState == STATE_MENU &&
        ((gameState = STATE_SELECT_LEVEL), createScene());
    }),
    stage.addChild(e),
    attachMouseEvents.call(e);
  var i = new Sprite(bitmaps.credits, 122, 43, 3);
  (i.x = 230),
    (i.y = 175),
    i.stop(),
    (i.onclick = showCredits),
    stage.addChild(i),
    attachMouseEvents.call(i);
  var i = new Sprite(bitmaps.bobMenu, 52, 58, 12);
  (i.x = 235), (i.y = 78), (i.animDelay = 2), stage.addChild(i);
  var i = new Sprite(bitmaps.bob1, 88, 95);
  (i.x = 90), (i.y = 250), (i.onclick = loadSnailBob1), stage.addChild(i);
  var i = new Sprite(bitmaps.transporant, 120, 50, 19);
  (i.x = 95), (i.y = 185), (i.onclick = loadSnailBob1), stage.addChild(i);
  var i = new Sprite(bitmaps.soundButton, 46, 46, 2);
  (i.x = 240),
    (i.y = 260),
    i.gotoAndStop(isMusicOn ? 0 : 1),
    (i.onclick = toggleSound),
    stage.addChild(i),
    (i = new Sprite(bitmaps.intro, 78, 28, 3)),
    (i.x = 440),
    (i.y = 15),
    i.stop(),
    (i.onclick = function () {
      (gameState = STATE_COMICS), createScene();
    }),
    stage.addChild(i),
    attachMouseEvents.call(i);
}
function showCredits() {
  function t() {
    n.remove(), (gameState = STATE_MENU), (i.destroy = !0);
  }
  function e(t) {
    (t.target.gscaleX *= -1),
      (a.visible = !a.visible),
      (r.visible = !r.visible);
  }
  if (gameState == STATE_MENU) {
    gameState = STATE_CREDITS;
    var i = new Sprite(null, 480, 320);
    (i.x = 240),
      (i.y = 160),
      (i.fillColor = "#000"),
      (i.opacity = 0.3),
      (i.onclick = function () {
        return !1;
      }),
      stage.addChild(i);
    var n = new SpritesGroup(stage);
    (n.x = 240), (n.y = 160), (n.scaleX = 0);
    var o = new Sprite(bitmaps.credits_back, 200, 171);
    (o.gx = 0), (o.gy = 0), n.addChild(o, !0);
    var a = new Sprite(bitmaps.auth1, 156, 128);
    (a.gx = 0), (a.gy = 0), n.addChild(a, !0);
    var r = new Sprite(bitmaps.auth2, 146, 120);
    (r.gx = 0), (r.gy = 0), (r.visible = !1), n.addChild(r, !0);
    var s = new Sprite(bitmaps.play_credits, 36, 35);
    (s.gx = 23), (s.gy = -30), (s.onclick = e), n.addChild(s, !0);
    var l = new Sprite(bitmaps.close_credits, 36, 35);
    (l.gx = 38),
      (l.gy = -30),
      (l.onclick = function () {
        var e = stage.createTween(
          n,
          "scaleX",
          1,
          0,
          Math.floor(fps / 5),
          Easing.circular.easeOut
        );
        (e.onfinish = t), e.play();
      }),
      n.addChild(l, !0),
      stage
        .createTween(
          n,
          "scaleX",
          0,
          1,
          Math.floor(fps / 5),
          Easing.circular.easeOut
        )
        .play();
  }
}
function showMoreGames() {
  window.open(MORE_GAMES_URL);
}
function showWalkthrough() {
  window.open(WALKTHROUGH_URL);
}
function loadSnailBob1() {
  SNAIL_BOB1_URL && window.open(SNAIL_BOB1_URL);
}
function checkIfWin() {
  stage.hitTest(field.bob, field.destination) &&
    getDistance(field.bob, field.destination) < 17 &&
    showWinScreen();
}
function showWinScreen() {
  if (gameState == STATE_GAME) {
    if (
      (mixer.stop(1),
      levelsScores[currentLevel - 1] < gameScore &&
        ((levelsScores[currentLevel - 1] = gameScore), saveLevelsScores()),
      MobileAPI.exec("scored", gameScore),
      ExternalAPI.exec("levelEnded"),
      isSoundOn && mixer.play("game_victory"),
      currentLevel == levels.length)
    )
      return (gameState = STATE_FINAL), void showFinalScreen();
    gameState = STATE_VICTORY;
    var t = new Sprite(null, stage.screenWidth, stage.screenHeight);
    t.setPosition(getStageCenter(), getStageHeightCenter()),
      (t.fillColor = "#000"),
      (t.opacity = 0.5),
      (t.onclick = function () {
        return !1;
      }),
      stage.addChild(t);
    var e = new SpritesGroup(stage);
    (e.x = 240), (e.y = 160), (e.scaleX = 0.01), (e.scaleY = 0.01);
    var i = new Sprite(bitmaps.PanelLevelComplete, 250, 244);
    (i.gx = 0), (i.gy = 0), e.addChild(i, !0);
    var n = new Sprite(bitmaps.LevelCompleteBobs, 88, 86, 9);
    (n.gx = 38), (n.gy = -38.5);
    var o = Math.ceil(8 * Math.random());
    n.gotoAndStop(o), e.addChild(n, !0);
    var a = new SimpleText(bitmaps.levelCompleteNum, 16, 18);
    (a.align = a.ALIGN_CENTER),
      (a.x = 12),
      (a.y = 7),
      a.write(gameScore),
      a.addToGroup(e);
    var r = stage.setInterval(function () {
        (e.scaleX += 0.06),
          (e.scaleY += 0.06),
          e.scaleX >= 1 &&
            ((e.scaleX = 1),
            (e.scaleY = 1),
            (s.opacity = l.opacity = 1),
            stage.clearInterval(r));
      }, 1),
      s = new Sprite(bitmaps.NextLeveButton, 108, 37);
    s.setPosition(290, 220),
      (s.opacity = 0),
      (s.onclick = function (t) {
        var e = t.target;
        if (!e.locked)
          return (
            (e.locked = !0),
            MobileAPI.exec("levelUp", startNextLevel) || startNextLevel(),
            !1
          );
      }),
      stage.addChild(s);
    var l = new Sprite(bitmaps.LVL_map, 65, 44);
    l.setPosition(180, 220),
      (l.onclick = function () {
        return (gameState = STATE_SELECT_LEVEL), createScene(), !1;
      }),
      (l.opacity = 0),
      stage.addChild(l),
      ExternalAPI.exec("showAds");
  }
}
function showGameOverScreen() {
  stage.setTimeout(function () {
    if (gameState == STATE_GAME) {
      (gameState = STATE_GAME_OVER), mixer.stop(1);
      var t = new Sprite(null, stage.screenWidth, stage.screenHeight);
      t.setPosition(getStageCenter(), getStageHeightCenter()),
        (t.fillColor = "#FFFFFF"),
        (t.opacity = 0.5),
        (t.onclick = function () {
          return !1;
        }),
        stage.addChild(t);
      var e = new Sprite(bitmaps.GameOver, 251, 242);
      e.setPosition(getStageCenter(), getStageHeightCenter()),
        stage.addChild(e);
      var i = new Sprite(bitmaps.TryAgainButton, 101, 50);
      i.setPosition(getStageCenter() + 14, getStageHeightCenter() + 20),
        (i.onclick = function (t) {
          var e = t.target;
          e.locked ||
            ((e.locked = !0),
            MobileAPI.exec("gameOver", prepareLevel) || prepareLevel());
        }),
        stage.addChild(i);
      var n = new Sprite(bitmaps.WalkthroughButton, 91, 37);
      n.setPosition(i.x, i.y + 40),
        (n.onclick = showWalkthrough),
        stage.addChild(n);
    }
  }, fps);
}
function startNextLevel() {
  currentLevel != levels.length && levels[currentLevel].objects.length
    ? (currentLevel++, prepareLevel(), ExternalAPI.exec("levelStarted"))
    : ((gameState = STATE_SELECT_LEVEL), createScene());
}
function buildBackground() {
  stage && stage.drawScene(document.getElementById("screen_background"), !0);
}
function findObject(t) {
  for (var e = 0; e < objects.length; e++)
    if (objects[e].name == t) return objects[e];
  return !1;
}
function prepareLevel() {
  stage &&
    ((mc = new Sprite(bitmaps.hourglass, 100, 150, 1)),
    (mc.x = 240),
    (mc.y = 130),
    stage.addChild(mc)),
    setTimeout(function () {
      (gameState = STATE_GAME),
        (field = new GameField()),
        field.init(currentLevel - 1);
    }, (1e3 / fps) * 2);
}
function deleteObject(t) {
  (t.destroy = !0), t.box2dBody && world.DestroyBody(t.box2dBody);
}
function disableSpriteRotation(t) {
  t.target.rotation = 0;
}
function disableSpriteRotationWithCoords(t) {
  var e = new Vector(-t.target.syncX, -t.target.syncY);
  (t.target.x += e.x), (t.target.y += e.y), (t.target.rotation = 0);
}
function addBobState(t, e, i, n, o) {
  var a = field.bob,
    r = new Sprite(bitmaps[t], e, i, n, o);
  return (
    r.setPosition(a.x, a.y),
    (r.animDelay = 2),
    (r.visible = !1),
    r.gotoAndStop(0),
    (a[t] = r),
    a.states.push(r),
    stage.addChild(r),
    r
  );
}
function getBobLocation() {
  for (var t = 0, e = stage.objects.length; e > t; t++) {
    var i = stage.objects[t];
    if (i.info && -1 != i.info.indexOf("entrance")) {
      if ((i.setZIndex(20), -1 == i.info.indexOf("invisible"))) {
        var n = new Vector(-2, 8);
        n.rotate(-i.rotation);
        var o = new Sprite(bitmaps.backTube1, 56, 55);
        o.setPosition(i.x + n.x, i.y + n.y),
          (o.rotation = i.rotation),
          o.setZIndex(5),
          stage.addChild(o);
      }
      if (!i.custom)
        var a = stage.setInterval(function () {
          stage.hitTest(field.bob, i) ||
            (o && o.setStatic(!0), i.setStatic(!0), stage.clearInterval(a));
        }, fps);
      return { x: i.x - 7, y: i.y + 12 };
    }
  }
}
function getBodyByPoint(t, e) {
  var i = null;
  if (
    t &&
    ((stack = stage.getObjectsStackByCoord(t.x, t.y, !1)), stack.length > 0)
  )
    for (var n = stack.length - 1; n >= 0; n--)
      stack[n].box2dBody && stack[n].box2dBody != e && (i = stack[n].box2dBody);
  return i || (i = box2DCreateCircle(world, t.x, t.y, 1, 1, !0, 1, 0, 0)), i;
}
function createObject(t, e) {
  var t, e, i, n, o, a, r, s, l, c;
  if (
    ((mc =
      e.info && -1 == e.info.indexOf("tiles")
        ? new Sprite(bitmaps[e.name], e.width, e.height, e.frames)
        : new TilesSprite(
            bitmaps[e.name],
            e.width,
            e.height,
            e.frames,
            e.rows,
            e.columns
          )),
    (mc.x = t.x),
    (mc.y = t.y),
    mc.setZIndex(10),
    (mc.rotation = t.rotation),
    stage.addChild(mc),
    e.bodyType != NONE)
  ) {
    if (
      ((fixed = "undefined" != typeof t.fixed ? t.fixed : e.fixed),
      (n = "undefined" != typeof t.density ? t.density : e.density),
      (o = "undefined" != typeof t.restitution ? t.restitution : e.restitution),
      (a = "undefined" != typeof t.friction ? t.friction : e.friction),
      0 >= n && (fixed = !0),
      (l = e.bodyWidth ? e.bodyWidth : e.width),
      (c = e.bodyHeight ? e.bodyHeight : e.height),
      (r = t.x),
      (s = t.y),
      e.bodyPosCorrect &&
        ((r += e.bodyPosCorrect.x),
        (s += e.bodyPosCorrect.y),
        (mc.syncX = e.bodyPosCorrect.x),
        (mc.syncY = e.bodyPosCorrect.y),
        (mc.onbox2dsync = spritesSync)),
      e.bodyType == BOX &&
        (i = box2DCreateBox(
          world,
          r,
          s,
          l / 2,
          c / 2,
          t.rotation,
          fixed,
          n,
          o,
          a
        )),
      e.bodyType == CIRCLE &&
        (i = box2DCreateCircle(world, r, s, l / 2, t.rotation, fixed, n, o, a)),
      e.bodyType == POLY &&
        (i = box2DCreatePoly(
          world,
          r,
          s,
          e.points,
          t.rotation,
          fixed,
          n,
          o,
          a
        )),
      e.joints)
    )
      for (var h = 0; h < e.joints.length; h++)
        if ("pivot" == e.joints[h].type) {
          var m = new Vector(e.joints[h].x, e.joints[h].y);
          0 != t.rotation && m.rotate(-t.rotation), (m.x += t.x), (m.y += t.y);
          var p = box2DCreateCircle(world, m.x, m.y, 1, 0, !0, 0.01, 0, 0);
          box2DCreateRevoluteJoint(world, p, i, p.GetCenterPosition());
        }
    (i.sprite = mc), (mc.box2dBody = i);
  }
  if (((mc.info = e.info), (mc.custom = t.custom), "lever" == e.info)) {
    if (!t.custom || -1 == t.custom.indexOf("no_cover")) {
      var u = new Vector(0, -10);
      u.rotate(-mc.rotation);
      var d = new Sprite(bitmaps.lever_cover, 29, 6);
      (d.rotation = mc.rotation),
        (d.x = mc.x + u.x),
        (d.y = mc.y + u.y),
        d.setZIndex(11),
        stage.addChild(d),
        (mc.cover = d);
    }
    (t.custom && -1 != t.custom.indexOf("no_static")) ||
      (d && (d["static"] = !0), (mc["static"] = !0));
    var y = new Vector(0, -5);
    y.rotate(-mc.rotation), addHint.call(mc, y.x, y.y);
  }
  if (
    ("button_red" == e.info &&
      (attachMouseEvents.call(mc), "dont_hint" != t.custom && addHint.call(mc)),
    ("button_blue_down" == e.info || "button_blue_left" == e.info) &&
      (attachMouseEvents.call(mc),
      !t.custom || -1 == t.custom.indexOf("no_hint")))
  ) {
    var u = new Vector(-1, 0);
    u.rotate(-t.rotation), addHint.call(mc, u.x, u.y);
  }
  return (mc.obType = e.type), mc;
}
function stopAnimations() {
  for (var t = 0, e = stage.objects.length; e > t; t++) {
    var i = stage.objects[t];
    i.totalFrames > 1 && i.gotoAndStop(0);
  }
}
function hideInvisibleImg() {
  for (var t = 0, e = stage.objects.length; e > t; t++) {
    var i = stage.objects[t];
    i.info && -1 != i.info.indexOf("invisible") && (i.visible = !1);
  }
}
function addHint(t, e) {
  function i() {
    var t = this,
      e = stage.setInterval(function () {
        t.rotation += 0.05;
      }, 1);
    this.removeHint = function () {
      stage.clearInterval(e);
      var i = stage.setInterval(function () {
        (t.opacity -= 0.1),
          t.opacity <= 0 && (stage.clearInterval(i), (t.destroy = !0));
      }, 1);
    };
  }
  var n = this,
    o = new Sprite(bitmaps.hint, 30, 30);
  (o.x = t ? n.x + t : n.x),
    (o.y = e ? n.y + e : n.y),
    (o.info = "hint"),
    o.setZIndex(13),
    stage.addChild(o),
    i.call(o),
    (this.hint = o);
}
function getDistance(t, e) {
  return Math.sqrt((e.x - t.x) * (e.x - t.x) + (e.y - t.y) * (e.y - t.y));
}
function drawScore() {
  function t() {
    (scoreText = new SimpleText(bitmaps.score_num_ingame, 8, 12)),
      (scoreText.align = scoreText.ALIGN_CENTER),
      (scoreText.x = 265),
      (scoreText.y = 305),
      scoreText.write(gameScore);
  }
  if (
    gameState != STATE_MENU &&
    gameState != STATE_SELECT_LEVEL &&
    gameState != STATE_FINAL
  )
    if (gameState == STATE_GAME) {
      if (
        (clearTimeout(tmScore),
        gameScore--,
        0 > gameScore && (gameScore = 0),
        scoreText)
      ) {
        var e;
        for (e = 0; e < scoreText.sprites.length; e++)
          scoreText.sprites[e] && (scoreText.sprites[e].destroy = !0);
      }
      t(),
        (tmScore = setTimeout(function () {
          if (scoreText) {
            var t;
            for (t = 0; t < scoreText.sprites.length; t++)
              scoreText.sprites[t] && (scoreText.sprites[t].destroy = !0);
          }
          drawScore();
        }, 500));
    } else {
      t();
      for (var i = 0; i < scoreText.sprites.length; i++)
        scoreText.sprites[i].setZIndex(36);
    }
}
function toggleSound(t) {
  mixer &&
    (isMusicOn
      ? ((isSoundOn = !1),
        (isMusicOn = !1),
        mixer.stop(1),
        mixer.stop(0),
        t.target.gotoAndStop(1),
        Utils.setCookie("snail_bob_sound", 2))
      : (isWebAudioSupport && (isSoundOn = !0),
        (isMusicOn = !0),
        mixer.play("background_music", !0, !0, 0),
        loopSound && mixer.play(loopSound, !0, !0, 1),
        t.target.gotoAndStop(0),
        Utils.setCookie("snail_bob_sound", 1)));
}
function deStaticCover(t) {
  for (var e = 0; e < stage.objects.length; e++) {
    var i = stage.objects[e];
    if (i.bitmap && -1 != i.bitmap.src.indexOf(t)) {
      var n = stage.getMaxZIndexInStack(stage.objects);
      i.setZIndex(stage.objects[n].zIndex + 1), i.setStatic(!1);
    }
  }
}
function leverOnenterframe(t) {
  var e = t.target;
  5 == e.currentFrame &&
    e.animated &&
    (e.stop(),
    e.hint.removeHint(),
    e.custom ||
      (e.setStatic(!0),
      stage.setTimeout(function () {
        e.cover.setStatic(!0);
      }, 1)));
}
function createStage() {
  stage && (stage.destroy(), stage.stop()),
    (stage = new Stage(
      "screen",
      Math.round(480 * screenWidthCoef),
      Math.round(320 * screenHeightCoef)
    )),
    (stage.delay = 1e3 / fps),
    (stage.showFPS = !1),
    (stage.onpretick = mainLoop),
    (stage.onposttick = debugDraw),
    stage.setBackgroundCanvas("screen_background"),
    ExternalAPI.exec("setStage", stage);
}
var CRENDER_DEBUG = !1;
"undefined" == typeof window.console &&
  (window.console = { log: function () {} });
var Utils;
window.Utils || (Utils = {}),
  (Utils.detectMobileBrowser = function () {
    var t = !!(
      navigator.userAgent.match(/Android/i) ||
      navigator.userAgent.match(/webOS/i) ||
      navigator.userAgent.match(/iPhone/i) ||
      navigator.userAgent.match(/iPad/i) ||
      navigator.userAgent.match(/iPod/i) ||
      navigator.userAgent.match(/BlackBerry/i) ||
      navigator.userAgent.match(/Windows Phone/i)
    );
    return t;
  }),
  (Utils.detectTouchScreen = function () {
    return (
      "ontouchstart" in window ||
      navigator.MaxTouchPoints > 0 ||
      navigator.msMaxTouchPoints > 0
    );
  }),
  (Utils.getTouchStartEvent = function () {
    return Utils.isWindowsPhone() ? "MSPointerDown" : "touchstart";
  }),
  (Utils.getTouchMoveEvent = function () {
    return Utils.isWindowsPhone() ? "MSPointerMove" : "touchmove";
  }),
  (Utils.getTouchEndEvent = function () {
    return Utils.isWindowsPhone() ? "MSPointerUp" : "touchend";
  }),
  (Utils.touchScreen = Utils.detectMobileBrowser()),
  (Utils.globalScale = 1),
  (Utils.globalPixelScale = 1),
  (Utils.isWindowHidden = !1),
  (Utils.DOMMainContainerId = "main_container"),
  (Utils.DOMProgressContainerId = "progress_container"),
  (Utils.DOMProgressId = "progress"),
  (Utils.DOMScreenBackgroundContainerId = "screen_background_container"),
  (Utils.DOMScreenBackgroundWrapperId = "screen_background_wrapper"),
  (Utils.DOMScreenBackgroundId = "screen_background"),
  (Utils.DOMScreenContainerId = "screen_container"),
  (Utils.DOMScreenWrapperId = "screen_wrapper"),
  (Utils.DOMScreenId = "screen"),
  (Utils.DOMP2lContainerId = "p2l_container"),
  (Utils.DOMP2lId = "p2l"),
  (Utils.DOMMarkId = "mark"),
  (Utils.trace = function (t) {
    var e;
    try {
      throw new Error("");
    } catch (i) {
      e = i.stack || "";
    }
    return (
      (e = e.split("\n")),
      e.splice(0, 2),
      (e = e.join("\n")),
      t || console.log(e),
      e
    );
  }),
  (Utils.setCookie = function (t, e) {
    try {
      window.localStorage.setItem(t, e);
    } catch (i) {
      var n = new Date();
      n.setDate(n.getDate() + 3650),
        (document.cookie = t + "=" + e + "; expires=" + n.toUTCString());
    }
  }),
  (Utils.getCookie = function (t) {
    var e;
    try {
      e = window.localStorage.getItem(t);
    } catch (i) {
      var n = t + "=",
        o = document.cookie.indexOf(n);
      if (-1 == o) return null;
      var a = document.cookie.indexOf(";", o + n.length);
      -1 == a && (a = document.cookie.length),
        (e = decodeURIComponent(document.cookie.substring(o + n.length, a)));
    }
    return e;
  }),
  (Utils.bindEvent = function (t, e, i) {
    t.addEventListener
      ? t.addEventListener(e, i, !1)
      : t.attachEvent && t.attachEvent("on" + e.toLowerCase(), i);
  }),
  (Utils.unbindEvent = function (t, e, i) {
    t.removeEventListener
      ? t.removeEventListener(e, i, !1)
      : t.detachEvent && t.detachEvent("on" + e, i);
  }),
  (Utils.getObjectLeft = function (t) {
    var e = t.offsetLeft;
    return t.offsetParent && (e += Utils.getObjectLeft(t.offsetParent)), e;
  }),
  (Utils.getObjectTop = function (t) {
    var e = t.offsetTop;
    return t.offsetParent && (e += Utils.getObjectTop(t.offsetParent)), e;
  }),
  (Utils.parseGet = function () {
    var t,
      e,
      i = {},
      n = window.location.toString(),
      o = window.location.toString().indexOf("?");
    if (o >= 0) {
      (n = n.substr(o + 1, n.length)), (e = n.split("&"));
      for (var a = 0; a < e.length; a++)
        (t = e[a].split("=")), (i[t[0]] = t[1]);
    }
    return i;
  }),
  (Utils.getMouseCoord = function (t, e) {
    var i = t || window.event;
    if ((i.touches && (i = i.touches[0]), !i)) return { x: 0, y: 0 };
    var n = 0,
      o = 0,
      a = 0,
      r = 0;
    e && ((n = Utils.getObjectLeft(e)), (o = Utils.getObjectTop(e))),
      i.pageX || i.pageY
        ? ((a = i.pageX), (r = i.pageY))
        : (i.clientX || i.clientY) &&
          ((a =
            i.clientX +
            (document.documentElement.scrollLeft || document.body.scrollLeft) -
            document.documentElement.clientLeft),
          (r =
            i.clientY +
            (document.documentElement.scrollTop || document.body.scrollTop) -
            document.documentElement.clientTop));
    var s = a - n,
      l = r - o;
    return { x: s, y: l };
  }),
  (Utils.removeFromArray = function (t, e) {
    for (var i = [], n = 0; n < t.length; n++) t[n] != e && i.push(t[n]);
    return i;
  }),
  (Utils.showLoadProgress = function (t) {
    var e = Utils.globalScale,
      i = "Loading: " + t + "%";
    (i += "<br><br>"),
      (i +=
        '<div style="display: block; background: #000; width: ' +
        t * e * 2 +
        "px; height: " +
        10 * e +
        'px;">&nbsp;</div>'),
      (document.getElementById(Utils.DOMProgressId).innerHTML = i);
  }),
  (Utils.hideAddressBarLock = !1),
  (Utils.mobileHideAddressBar = function () {
    Utils.hideAddressBarLock || window.scrollTo(0, 1);
  }),
  (Utils.mobileCheckIphone4 = function () {
    return (
      Utils.detectMobileBrowser() &&
      navigator.userAgent.indexOf("iPhone") >= 0 &&
      2 == window.devicePixelRatio
    );
  }),
  (Utils.mobileCheckBrokenAndroid = function () {
    return (
      Utils.detectMobileBrowser() &&
      Utils.isAndroid() &&
      !Utils.isChrome() &&
      !Utils.isFirefox()
    );
  }),
  (Utils.mobileCheckSlowDevice = function () {
    return (
      (Utils.mobileCheckBrokenAndroid() &&
        navigator.userAgent.toLowerCase().indexOf("sm-t310") >= 0) ||
      (Utils.detectMobileBrowser() &&
        Utils.isAndroid() &&
        Utils.isFirefox() &&
        navigator.userAgent.toLowerCase().indexOf("sm-t310") >= 0)
    );
  }),
  (Utils.isChrome = function () {
    var t = !1;
    if (
      navigator.userAgent.toLowerCase().indexOf("chrome") >= 0 &&
      ((t = !0), Utils.isAndroid())
    ) {
      var e =
        parseInt((/Chrome\/([0-9]+)/.exec(navigator.appVersion) || 0)[1], 10) ||
        0;
      22 > e && (t = !1);
    }
    return t;
  }),
  (Utils.isAndroid = function () {
    return navigator.userAgent.toLowerCase().indexOf("android") >= 0;
  }),
  (Utils.isIOS = function () {
    return !Utils.isWindowsPhone() &&
      navigator.userAgent.toLowerCase().match(/(ipad|iphone|ipod)/g)
      ? !0
      : !1;
  }),
  (Utils.isPlayFreeBrowser = function () {
    return navigator.userAgent.toLowerCase().indexOf("playfreebrowser") >= 0;
  }),
  (Utils.isFirefox = function () {
    return navigator.userAgent.toLowerCase().indexOf("firefox") >= 0;
  }),
  (Utils.isIE = function () {
    return (
      navigator.userAgent.toLowerCase().indexOf("MSIE") >= 0 ||
      "Microsoft Internet Explorer" == navigator.appName
    );
  }),
  (Utils.isWindowsPhone = function () {
    return navigator.userAgent.toLowerCase().indexOf("windows phone") >= 0;
  }),
  (Utils.disableCorrectPixelRatio = !1),
  (Utils.mobileCorrectPixelRatio = function () {
    if (!Utils.isWindowsPhone()) {
      for (
        var t = document.getElementsByTagName("head")[0],
          e = t.getElementsByTagName("meta"),
          i = !0,
          n = null,
          o = "",
          a = 0;
        a < e.length;
        a++
      )
        if ("viewport" == e[a].name) {
          (n = e[a]), (i = !1);
          break;
        }
      i && ((n = document.createElement("meta")), (n.name = "viewport")),
        (o += "width=device-width, user-scalable=no");
      var r = 1 / (window.devicePixelRatio ? window.devicePixelRatio : 1);
      (r = r.toFixed(2)),
        Utils.disableCorrectPixelRatio && (r = 1),
        (o +=
          ", initial-scale=" +
          r +
          ", maximum-scale=" +
          r +
          ", minimum-scale=" +
          r),
        (n.content = o),
        i && document.getElementsByTagName("head")[0].appendChild(n);
    }
  }),
  (Utils.supportedScales = [
    { scale: 1, width: 320, height: 480 },
    { scale: 1.5, width: 480, height: 720 },
    { scale: 2, width: 640, height: 960 },
  ]),
  (Utils.getMobileScreenResolution = function (t) {
    var e = 1,
      i = window.innerWidth,
      n = window.innerHeight;
    (i && n) || ((i = screen.width), (n = screen.height)),
      Utils.disableCorrectPixelRatio &&
        (e = window.devicePixelRatio ? window.devicePixelRatio : 1),
      (i *= e),
      (n *= e);
    var o = Utils.clone(Utils.supportedScales),
      a = { width: 0, height: 0 },
      r = "";
    if (Utils.detectMobileBrowser())
      (a.width = Math.min(i, n)), (a.height = Math.max(i, n)), (r = "height");
    else {
      if (t)
        for (var s = 0; s < o.length; s++) {
          var l = o[s].width;
          (o[s].width = o[s].height), (o[s].height = l);
        }
      (a.width = i), (a.height = n), (r = "height");
    }
    var c = Number.MAX_VALUE;
    for (s = 0; s < o.length; s++) {
      var h = Math.abs(a[r] - o[s][r]);
      c > h && ((c = h), (e = o[s].scale));
    }
    return Utils.getScaleScreenResolution(e, t);
  }),
  (Utils.getScaleScreenResolution = function (t, e) {
    var i = Math.round(320 * t),
      n = Math.round(480 * t);
    return { width: e ? n : i, height: e ? i : n, scale: t };
  }),
  (Utils.imagesRoot = "images"),
  (Utils.initialResolution = { width: 320, height: 480, scale: 1 }),
  (Utils.ignoreMobileHeightCorrection = !1),
  (Utils.p2lImagePath = null),
  (Utils.createLayout = function (t, e) {
    var i = Utils.globalScale;
    Utils.initialResolution = e;
    var n = window.innerHeight;
    document.body.style.overflow = "hidden";
    var o = Utils.p2lImagePath || Utils.imagesRoot + "/p2l.jpg",
      a = "";
    (a +=
      '<div id="' +
      Utils.DOMProgressContainerId +
      '" align="center" style="width: 100%; height: ' +
      n +
      'px; display: block; position: absolute; left: 0px; top: 0px;">'),
      (a +=
        '<table cellspacing="0" cellpadding="0" border="0"><tr><td id="' +
        Utils.DOMProgressId +
        '" align="center" valign="middle" style="width: ' +
        e.width +
        "px; height: " +
        e.height +
        "px; color: #000; background: #fff; font-weight: bold; font-family: Verdana; font-size: " +
        12 * i +
        'px; vertical-align: middle; box-sizing: border-box"></td></tr></table>'),
      (a += "</div>"),
      (a +=
        '<div id="' +
        Utils.DOMScreenBackgroundContainerId +
        '" style="width: 100%; height: ' +
        n +
        'px; position: absolute; left: 0px; top: 0px; display: none; z-index: 2;">'),
      (a +=
        '<div id="' +
        Utils.DOMScreenBackgroundWrapperId +
        '" style="width: ' +
        e.width +
        "px; height: " +
        e.height +
        'px; position: relative; left: 0px; overflow: hidden;">'),
      (a +=
        '<canvas id="' +
        Utils.DOMScreenBackgroundId +
        '" width="' +
        e.width +
        '" height="' +
        e.height +
        '" style="transform: translateZ(0)"></canvas>'),
      (a += "</div>"),
      (a += "</div>"),
      (a +=
        '<div id="' +
        Utils.DOMScreenContainerId +
        '" style="width: 100%; height: ' +
        n +
        'px; position: absolute; left: 0px; top: 0px; display: none; z-index: 3;">'),
      (a +=
        '<div id="' +
        Utils.DOMScreenWrapperId +
        '" width="' +
        e.width +
        '" height="' +
        e.height +
        '" style="width: ' +
        e.width +
        "px; height: " +
        e.height +
        'px; position: relative; left: 0px; overflow: hidden;">'),
      (a +=
        '<canvas id="' +
        Utils.DOMScreenId +
        '" style="position: absolute; left: 0px; top: 0px;" width="' +
        e.width +
        '" height="' +
        e.height +
        '">You browser does not support this application :(</canvas>'),
      (a += "</div>"),
      (a += "</div>"),
      (t.innerHTML = a);
    var r = document.createElement("div");
    r.setAttribute("id", Utils.DOMP2lContainerId),
      r.setAttribute("align", "center"),
      r.setAttribute(
        "style",
        "width: 100%; height: " +
          n +
          "px; position: absolute; left: 0px; top: 0px; visibility: hidden; z-index: 1000; background-color: #fff; background-image: url(" +
          o +
          "); background-repeat: no-repeat; background-position: center center"
      );
    var s = document.createElement("img");
    if (
      (s.setAttribute("id", Utils.DOMP2lId),
      (s.width = 1),
      (s.height = 1),
      (s.style.display = "none"),
      r.appendChild(s),
      t.appendChild(r),
      window.parent == window && Utils.isAndroid() && Utils.isFirefox())
    ) {
      var l = document.createElement("div");
      l.setAttribute("id", Utils.DOMMarkId),
        (l.style.position = "fixed"),
        (l.style.right = "0px"),
        (l.style.bottom = "0px"),
        (l.style.width = "1px"),
        (l.style.height = "1px"),
        (l.style.background = ""),
        (l.style.zIndex = "100000"),
        t.appendChild(l);
    }
    var c = document.createElement("style");
    c.type = "text/css";
    var h = "html body {-ms-content-zooming:none;";
    (h += "content-zooming:none;"),
      (h += "-ms-touch-action:none;"),
      (h += "touch-action: none;} "),
      (h += "body {margin:0;"),
      (h += "padding:0;"),
      (h += "background:#000;}"),
      (c.innerHTML = h),
      document.getElementsByTagName("head")[0].appendChild(c),
      Utils.addDetectTouchScreenEvents(),
      Utils.fitLayoutToScreen();
  }),
  (Utils.addDetectTouchScreenEvents = function () {
    var t = document.getElementById(Utils.DOMScreenId);
    Utils.bindEvent(t, "mousemove", function () {
      Utils.touchScreen = !1;
    }),
      Utils.bindEvent(t, Utils.getTouchStartEvent(), function () {
        Utils.touchScreen = !0;
      });
  }),
  (Utils.showMainLayoutContent = function () {
    (document.getElementById(Utils.DOMProgressContainerId).style.display =
      "none"),
      (document.getElementById(Utils.DOMScreenContainerId).style.display =
        "block"),
      (document.getElementById(
        Utils.DOMScreenBackgroundContainerId
      ).style.display = "block");
  }),
  (Utils.preventEvent = function (t) {
    return (
      t.preventDefault(),
      t.stopPropagation(),
      (t.cancelBubble = !0),
      (t.returnValue = !1),
      !1
    );
  }),
  (Utils.touchStartEventDisabled = !1),
  (Utils.preventTouchStart = function () {
    Utils.touchStartEventDisabled &&
      Utils.bindEvent(
        document.body,
        Utils.getTouchStartEvent(),
        Utils.preventEvent
      );
  }),
  (Utils.removePreventTouchStart = function () {
    Utils.touchStartEventDisabled &&
      Utils.unbindEvent(
        document.body,
        Utils.getTouchStartEvent(),
        Utils.preventEvent
      );
  }),
  (Utils.addMobileListeners = function (t, e) {
    (e || !navigator.userAgent.match(/(iPad|iPhone|iPod).*CPU.*OS 7_\d/i)) &&
      ((Utils.touchStartEventDisabled = !0), Utils.preventTouchStart()),
      Utils.isPlayFreeBrowser() ||
        Utils.bindEvent(window, "scroll", function () {
          setTimeout(Utils.mobileHideAddressBar, 300);
        });
    var i = Utils.getVisibiltyProps();
    i.visibilityChange &&
      document.addEventListener(
        i.visibilityChange,
        Utils.handleVisibilityChange,
        !1
      ),
      setInterval(function () {
        Utils.checkOrientation(t);
      }, 500),
      setTimeout(Utils.mobileHideAddressBar, 500);
  }),
  (Utils.handleVisibilityChange = function () {
    (Utils.isWindowHidden = document[Utils.getVisibiltyProps().hidden]),
      Utils.dispatchEvent(Utils.isWindowHidden ? "hidewindow" : "showwindow"),
      Utils.fixChromeContext();
  }),
  (Utils.getVisibiltyProps = function () {
    var t, e;
    return (
      "undefined" != typeof document.hidden
        ? ((t = "hidden"), (e = "visibilitychange"))
        : "undefined" != typeof document.mozHidden
        ? ((t = "mozHidden"), (e = "mozvisibilitychange"))
        : "undefined" != typeof document.msHidden
        ? ((t = "msHidden"), (e = "msvisibilitychange"))
        : "undefined" != typeof document.webkitHidden &&
          ((t = "webkitHidden"), (e = "webkitvisibilitychange")),
      { hidden: t, visibilityChange: e }
    );
  }),
  (Utils.staticWindowRect = null),
  (Utils.setWindowRect = function (t, e) {
    Utils.staticWindowRect = { width: t, height: e };
  }),
  (Utils.getWindowRect = function () {
    return window.parent == window &&
      Utils.isAndroid() &&
      Utils.isFirefox() &&
      document.getElementById(Utils.DOMMarkId)
      ? {
          width: window.innerWidth,
          height: document.getElementById(Utils.DOMMarkId).offsetTop + 1,
        }
      : {
          width: window.innerWidth,
          height: window.innerHeight,
        };
  }),
  (Utils.storeOrient = null),
  (Utils.noCheckOrient = !1),
  (Utils.checkOrientation = function (t) {
    if (
      Utils.detectMobileBrowser() &&
      document.getElementById(Utils.DOMScreenContainerId) &&
      !Utils.noCheckOrient &&
      1 != Utils.parseGet().nocheckorient
    ) {
      var e = Utils.getWindowRect(),
        i = e.width > e.height;
      if (Utils.storeOrient !== i) {
        Utils.storeOrient = i;
        var n = i == t;
        n
          ? (Utils.dispatchEvent("unlockscreen"),
            (document.getElementById(Utils.DOMP2lContainerId).style.visibility =
              "hidden"),
            (document.getElementById(
              Utils.DOMProgressContainerId
            ).style.visibility = "visible"),
            (document.getElementById(
              Utils.DOMScreenBackgroundContainerId
            ).style.display = "block"),
            (document.getElementById(Utils.DOMScreenContainerId).style.display =
              "block"))
          : (Utils.dispatchEvent("lockscreen"),
            (document.getElementById(Utils.DOMP2lContainerId).style.visibility =
              "visible"),
            (document.getElementById(
              Utils.DOMProgressContainerId
            ).style.visibility = "hidden"),
            (document.getElementById(
              Utils.DOMScreenBackgroundContainerId
            ).style.display = "none"),
            (document.getElementById(Utils.DOMScreenContainerId).style.display =
              "none")),
          setTimeout(Utils.mobileHideAddressBar, 900),
          setTimeout(Utils.fitLayoutToScreen, 1e3);
      }
    }
  }),
  (Utils.fitLayoutTimer = 0),
  (Utils.addFitLayoutListeners = function () {
    Utils.fitLayoutTimer = setInterval(Utils.fitLayoutToScreen, 500);
  }),
  (Utils.removeFitLayoutListeners = function () {
    clearInterval(Utils.fitLayoutTimer);
  }),
  (Utils.fitLayoutLock = !1),
  (Utils.fitLayoutCorrectHeight = 0),
  (Utils.fitLayoutAlign = "center"),
  (Utils.fitLayoutVerticalAlign = "top"),
  (Utils.layoutMargin = { left: 0, right: 0, top: 0, bottom: 0 }),
  (Utils.fixChromeContext = function () {
    if (Utils.isChrome()) {
      var t = document.getElementById(Utils.DOMScreenId);
      t && (t.width++, t.width--);
    }
  }),
  (Utils.fitLayoutToScreen = function (t) {
    var e, i, n, o, a;
    if (
      (Utils.isWindowHidden && Utils.fixChromeContext(),
      !Utils.fitLayoutLock &&
        ((a = Utils.getWindowRect()),
        ("object" == typeof t && t.width) ||
          ((o = Utils.staticWindowRect ? Utils.staticWindowRect : a),
          (i = o.width),
          (n = o.height),
          (n += Utils.fitLayoutCorrectHeight),
          (n -= Utils.layoutMargin.top),
          (n -= Utils.layoutMargin.bottom),
          (i -= Utils.layoutMargin.left),
          (i -= Utils.layoutMargin.right),
          (t = { width: i, height: n })),
        t.width &&
          t.height &&
          (e = document.getElementById(Utils.DOMScreenWrapperId))))
    ) {
      e.initWidth ||
        ((e.initWidth = Utils.initialResolution.width),
        (e.initHeight = Utils.initialResolution.height)),
        (i = e.initWidth),
        (n = e.initHeight);
      var r = t.width / i,
        s = t.height / n,
        l = s > r ? r : s;
      if (
        ((Utils.globalPixelScale = l),
        (i = Math.floor(i * l)),
        (n = Math.floor(n * l)),
        e.lastWidth != t.width ||
          e.lastHeight != t.height ||
          e.lastRealWidth != a.width ||
          e.lastRealHeight != a.height)
      ) {
        (e.lastWidth = t.width),
          (e.lastHeight = t.height),
          (e.lastRealWidth = a.width),
          (e.lastRealHeight = a.height),
          Utils.resizeElement(Utils.DOMScreenId, i, n),
          Utils.resizeElement(Utils.DOMScreenBackgroundId, i, n),
          Utils.resizeElement(Utils.DOMProgressContainerId, o.width, o.height),
          Utils.resizeElement(Utils.DOMProgressId, i, n),
          (e = Utils.resizeElement(Utils.DOMScreenWrapperId, i, n)),
          Utils.alignElement(e, a, i, n),
          (e = Utils.resizeElement(Utils.DOMScreenBackgroundWrapperId, i, n)),
          Utils.alignElement(e, a, i, n),
          Utils.resizeElement(Utils.DOMP2lContainerId, o.width, o.height),
          Utils.resizeElement(Utils.DOMScreenContainerId, o.width, o.height),
          Utils.resizeElement(
            Utils.DOMScreenBackgroundContainerId,
            o.width,
            o.height
          );
        var c = Math.floor(Math.min(a.width, a.height) / 2);
        (e = document.getElementById(Utils.DOMP2lContainerId)),
          e && (e.style.backgroundSize = c + "px " + c + "px"),
          Utils.dispatchEvent("fitlayout"),
          Utils.isPlayFreeBrowser() && window.scrollTo(1, 2),
          setTimeout(Utils.mobileHideAddressBar, 10),
          Utils.fixChromeContext();
      }
    }
  }),
  (Utils.alignElement = function (t, e, i, n) {
    t &&
      ((t.style.left =
        "left" == Utils.fitLayoutAlign
          ? Utils.layoutMargin.left + "px"
          : "right" == Utils.fitLayoutAlign
          ? Math.floor(e.width - i - Utils.layoutMargin.right) + "px"
          : Math.floor(
              (e.width -
                i -
                Utils.layoutMargin.left -
                Utils.layoutMargin.right) /
                2
            ) + "px"),
      (t.style.top =
        "top" == Utils.fitLayoutVerticalAlign
          ? Utils.layoutMargin.top + "px"
          : "bottom" == Utils.fitLayoutVerticalAlign
          ? Math.floor(e.height - n - Utils.layoutMargin.bottom) + "px"
          : Math.floor(
              (e.height -
                n -
                Utils.layoutMargin.top -
                Utils.layoutMargin.bottom) /
                2
            ) + "px"));
  }),
  (Utils.resizeElement = function (t, e, i) {
    var n = document.getElementById(t);
    return n
      ? ((n.style.width = Math.floor(e) + "px"),
        (n.style.height = Math.floor(i) + "px"),
        n)
      : null;
  }),
  (Utils.drawIphoneLimiter = function (t, e) {
    e
      ? t.drawRectangle(240, 295, 480, 54, "#f00", !0, 0.5, !0)
      : t.drawRectangle(160, 448, 320, 64, "#f00", !0, 0.5, !0);
  }),
  (Utils.drawGrid = function (t, e, i) {
    "undefined" == typeof e && (e = !1);
    var n = 10,
      o = 10;
    "undefined" == typeof i && (i = "#FFF");
    for (
      var a = 1, r = { w: e ? 480 : 320, h: e ? 320 : 480 }, s = n;
      s < r.w;
      s += n
    ) {
      var l = 0.1 + 0.1 * (((s - n) / n) % 10);
      t.drawLine(s, 0, s, r.h, a, i, l);
    }
    for (var c = o; c < r.h; c += o)
      (l = 0.1 + 0.1 * (((c - o) / o) % 10)), t.drawLine(0, c, r.w, c, a, i, l);
  }),
  (Utils.drawScaleFix = function (t, e) {
    0.75 == Utils.globalScale &&
      (e
        ? t.drawRectangle(507, 160, 54, 320, "#000", !0, 1, !0)
        : t.drawRectangle(160, 507, 320, 54, "#000", !0, 1, !0)),
      1.5 == Utils.globalScale &&
        (e
          ? t.drawRectangle(510, 160, 60, 320, "#000", !0, 1, !0)
          : t.drawRectangle(160, 510, 320, 60, "#000", !0, 1, !0));
  }),
  (Utils.grad2radian = function (t) {
    return t / (180 / Math.PI);
  }),
  (Utils.radian2grad = function (t) {
    return t * (180 / Math.PI);
  }),
  (Utils.eventsListeners = []),
  (Utils.onlockscreen = null),
  (Utils.onunlockscreen = null),
  (Utils.onhidewindow = null),
  (Utils.onshowwindow = null),
  (Utils.onfitlayout = null),
  (Utils.addEventListener = function (t, e) {
    EventsManager.addEvent(Utils, t, e, !1);
  }),
  (Utils.addEventListenerOnce = function (t, e) {
    EventsManager.addEvent(Utils, t, e, !0);
  }),
  (Utils.removeEventListener = function (t, e) {
    EventsManager.removeEvent(Utils, t, e);
  }),
  (Utils.dispatchEvent = function (t, e) {
    return EventsManager.dispatchEvent(Utils, t, e);
  }),
  (Utils.isArray = function (t) {
    return Array.isArray
      ? Array.isArray(t)
      : "[object Array]" === Object.prototype.toString.call(t);
  }),
  (Utils.isPlainObject = function (t) {
    return t && t.constructor ? t.constructor === Object : !1;
  }),
  (Utils.getFunctionArguments = function (t, e) {
    return "undefined" == typeof e && (e = 0), [].slice.call(t, e);
  }),
  (Utils.proxy = function (t, e) {
    for (var i = [], n = 2; n < arguments.length; n++) i.push(arguments[n]);
    return function () {
      for (var n = [], o = 0; o < arguments.length; o++) n.push(arguments[o]);
      return t.apply(e || this, n.concat(i));
    };
  }),
  (Utils.extend = function (t, e) {
    var i = function () {};
    (i.prototype = e.prototype),
      (t.prototype = new i()),
      (t.prototype.constructor = t),
      (t.superclass = e.prototype);
  }),
  (Utils.callSuperConstructor = function (t, e) {
    for (var i = [], n = 2; n < arguments.length; n++) i.push(arguments[n]);
    t.superclass.constructor.apply(e, i);
  }),
  (Utils.callSuperMethod = function (t, e, i) {
    for (var n = [], o = 3; o < arguments.length; o++) n.push(arguments[o]);
    return t.superclass[i].apply(e, n);
  }),
  (Utils.copyObjectProps = function (t, e) {
    for (var i in t)
      if (t.hasOwnProperty(i))
        if (Utils.isArray(t[i])) {
          e[i] = [];
          for (var n = 0; n < t[i].length; n++)
            "object" == typeof t[i][n] && null !== t[i][n]
              ? ((e[i][n] = Utils.cloneEmptyObject(t[i][n])),
                Utils.copyObjectProps(t[i][n], e[i][n]))
              : (e[i][n] = t[i][n]);
        } else
          Utils.isPlainObject(t[i])
            ? ((e[i] = {}), Utils.copyObjectProps(t[i], e[i]))
            : (e[i] = t[i]);
  }),
  (Utils.cloneEmptyObject = function (t) {
    return t.constructor ? new t.constructor() : {};
  }),
  (Utils.clone = function (t) {
    if (!t || "object" != typeof t) return t;
    var e = Utils.cloneEmptyObject(t);
    return Utils.copyObjectProps(t, e), e;
  }),
  (Utils.switchToTimeMode = function (t) {
    (Stage.TIMER_MODE = Stage.TIMER_MODE_TIME),
      (Tween.STEP_TYPE = Tween.STEP_BY_TIME),
      (StageTimer.TIMEOUT_TYPE = StageTimer.TIMEOUT_BY_TIME),
      (Sprite.CHANGE_FRAME_TYPE = Sprite.CHANGE_FRAME_BY_TIME),
      (Sprite.CHANGE_FRAME_DELAY = t);
  }),
  (Utils.getGameID = function () {
    if (window.GAME_ID && "my_game" != window.GAME_ID) return window.GAME_ID;
    for (var t = window.location.toString(), e = t.split("/"), i = ""; !i; )
      (i = e.pop()),
        i.split(".").length > 1 && (i = ""),
        0 == e.length && (i = "my_game");
    return i;
  }),
  (Utils.ajax = function (t, e, i, n, o, a) {
    function r(t) {
      "json" == n && (t = JSON.parse(t)),
        "xml" == n && (t = Utils.parseXMLString(t)),
        o && o(t, s);
    }
    var s,
      l = !1;
    if (
      ((s = window.XMLHttpRequest
        ? new XMLHttpRequest()
        : new ActiveXObject("Microsoft.XMLHTTP")),
      Utils.isIE() && window.XDomainRequest && !document.addEventListener)
    ) {
      var c = document.createElement("a");
      (c.href = t),
        window.location.hostname &&
          c.hostname &&
          window.location.hostname != c.hostname &&
          ((s = new XDomainRequest()), (l = !0));
    }
    if (
      (l
        ? ((s.onload = function () {
            r(s.responseText);
          }),
          (s.onerror = function () {
            a && a(1, s);
          }),
          (s.ontimeout = function () {
            a && a(0, s);
          }))
        : (s.onreadystatechange = function () {
            if (4 == s.readyState) {
              var t = s.responseText;
              (200 != s.status && 0 != s.status) || !t
                ? a && a(s.status, s)
                : r(t);
            }
          }),
      i)
    ) {
      if ("string" != typeof i) {
        var h = [];
        for (var m in i)
          h.push(encodeURIComponent(m) + "=" + encodeURIComponent(i[m]));
        i = h.join("&");
      }
    } else i = "";
    e || (e = "GET"),
      s.open(e, t + ("GET" == e ? "?" + i : ""), !0),
      "POST" != e ||
        l ||
        s.setRequestHeader("Content-type", "application/x-www-form-urlencoded"),
      s.send("GET" != e ? i : null);
  }),
  (Utils.get = function (t, e, i, n, o) {
    Utils.ajax(t, "GET", e, i, n, o);
  }),
  (Utils.post = function (t, e, i, n, o) {
    Utils.ajax(t, "POST", e, i, n, o);
  }),
  (Utils.getBezierBasis = function (t, e, i) {
    function n(t) {
      return 1 >= t ? 1 : t * n(t - 1);
    }
    return (n(e) / (n(t) * n(e - t))) * Math.pow(i, t) * Math.pow(1 - i, e - t);
  }),
  (Utils.getBezierCurve = function (t, e) {
    "undefined" == typeof e && (e = 0.1);
    var i = [];
    e /= t.length;
    for (var n = 0; 1 + e > n; n += e) {
      n > 1 && (n = 1);
      var o = i.length;
      i[o] = { x: 0, y: 0 };
      for (var a = 0; a < t.length; a++) {
        var r = Utils.getBezierBasis(a, t.length - 1, n);
        (i[o].x += t[a].x * r), (i[o].y += t[a].y * r);
      }
    }
    return i;
  }),
  (Utils.parseXMLString = function (t) {
    var e = null;
    if ("undefined" != typeof window.DOMParser)
      e = new window.DOMParser().parseFromString(t, "text/xml");
    else {
      if (
        "undefined" == typeof window.ActiveXObject ||
        !new window.ActiveXObject("Microsoft.XMLDOM")
      )
        throw new Error("No XML parser found");
      (e = new window.ActiveXObject("Microsoft.XMLDOM")),
        (e.async = "false"),
        e.loadXML(t);
    }
    return e;
  }),
  (Utils.gotoFullScreen = function (t) {
    (t = t || document.documentElement),
      t.requestFullscreen && t.requestFullscreen(),
      t.webkitRequestFullscreen && t.webkitRequestFullscreen(),
      t.mozRequestFullScreen && t.mozRequestFullScreen(),
      t.msRequestFullscreen && t.msRequestFullscreen();
  }),
  (Utils.cancelFullScreen = function () {
    document.cancelFullScreen && document.cancelFullScreen(),
      document.webkitCancelFullScreen && document.webkitCancelFullScreen(),
      document.mozCancelFullScreen && document.mozCancelFullScreen(),
      document.msExitFullscreen && document.msExitFullscreen(),
      document.exitFullscreen && document.exitFullscreen();
  }),
  (Utils.isFullScreen = function () {
    return !!(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement
    );
  }),
  (Utils.isFullScreenEnabled = function () {
    return !!(
      document.fullscreenEnabled ||
      document.webkitFullscreenEnabled ||
      document.mozFullScreenEnabled ||
      document.msFullscreenEnabled
    );
  }),
  (Utils.toggleFullScreen = function (t) {
    Utils.isFullScreen() ? Utils.cancelFullScreen() : Utils.gotoFullScreen(t);
  }),
  (Utils.sign = function (t) {
    return 0 == t ? 0 : t > 0 ? 1 : -1;
  }),
  (ImagesPreloader.prototype.load = function (t, e, i) {
    (this.data = t), (this.endCallback = e), (this.processCallback = i);
    for (var n = 0; n < this.data.length; n++) {
      var o = this.data[n],
        a = new Image();
      (a.src = o.src), (this.loadedImages[o.name] = a);
    }
    this.wait();
  }),
  (ImagesPreloader.prototype.wait = function () {
    var t = 0,
      e = 0;
    for (var i in this.loadedImages) this.loadedImages[i].complete && t++, e++;
    t >= e
      ? this.endCallback && this.endCallback(this.loadedImages)
      : (this.processCallback &&
          this.processCallback(
            Math.floor((t / e) * this.maxProgressVal + this.minProgressVal)
          ),
        setTimeout(this.wait, 50));
  }),
  (SoundsPreloader.prototype.isMp3Support = function () {
    return "" != document.createElement("audio").canPlayType("audio/mpeg");
  }),
  (SoundsPreloader.prototype.isWebAudio = function () {
    return Boolean(window.AudioMixer) && AudioMixer.isWebAudioSupport();
  }),
  (SoundsPreloader.prototype.load = function (t, e, i) {
    if (
      (t && (this.sounds = t),
      e && (this.endCallback = e),
      i && (this.progressCallback = i),
      !this.sounds || this.sounds.length < 1 || !this.isWebAudio())
    )
      return void (this.endCallback && this.endCallback());
    var n,
      o,
      a,
      r = this.isMp3Support() ? "mp3" : "ogg";
    this.loadedCount = 0;
    for (var s = this, l = 0; l < this.sounds.length; l++)
      (o = this.sounds[l] + "." + r),
        this.isWebAudio()
          ? ((n = window.XMLHttpRequest
              ? new XMLHttpRequest()
              : new ActiveXObject("Microsoft.XMLHTTP")),
            n.open("GET", o, !0),
            (n.responseType = "arraybuffer"),
            (n.onreadystatechange = function () {
              if (
                4 == this.readyState &&
                (200 == this.status || 0 == this.status)
              ) {
                var t = this.soundSrc;
                AudioMixer.waContext ||
                  (AudioMixer.waContext = new AudioContext()),
                  AudioMixer.waContext.decodeAudioData(
                    this.response,
                    function (e) {
                      (AudioMixer.buffer[t] = e), s.soundIsLoaded(null, s);
                    },
                    function () {
                      s.soundIsLoaded(null, s);
                    }
                  );
              }
              4 == this.readyState &&
                404 == this.status &&
                s.soundIsLoaded(null, s);
            }),
            (n.soundSrc = o),
            n.send())
          : ((a = document.createElement("audio")),
            (a.src = o),
            (a.type = "mp3" == r ? "audio/mpeg" : "audio/ogg"),
            (a.preload = "auto"),
            a.load(),
            a.addEventListener(
              "canplay",
              Utils.proxy(this.soundIsLoaded, a, this)
            ),
            a.addEventListener(
              "canplaythrough",
              Utils.proxy(this.soundIsLoaded, a, this)
            ));
  }),
  (SoundsPreloader.prototype.soundIsLoaded = function (t, e) {
    if (this.nodeName && "audio" == this.nodeName.toLowerCase()) {
      if (this.alreadyLoaded) return;
      this.alreadyLoaded = !0;
    }
    e.loadedCount++,
      e.progressCallback &&
        e.progressCallback(
          Math.floor(
            (e.loadedCount / e.sounds.length) * e.maxProgressVal +
              e.minProgressVal
          )
        ),
      e.loadedCount >= e.sounds.length && e.endCallback && e.endCallback();
  }),
  (Asset.prototype.detectSize = function () {
    if (!this.bitmap) return !1;
    try {
      isNaN(this.width) &&
        (this.width = this.bitmap.width ? parseInt(this.bitmap.width) : 0),
        isNaN(this.height) &&
          (this.height = this.bitmap.height ? parseInt(this.bitmap.height) : 0);
    } catch (t) {
      CRENDER_DEBUG && console.log(t);
    }
    return !isNaN(this.width) && !isNaN(this.height);
  }),
  (Asset.prototype.normalize = function (t) {
    this.ready ||
      (this.detectSize() &&
        ((isNaN(this.frames) || this.frames < 1) && (this.frames = 1),
        (isNaN(this.layers) || this.layers < 1) && (this.layers = 1),
        (this.width = Math.ceil(this.width / this.layers / t)),
        (this.height = Math.ceil(this.height / this.frames / t)),
        (this.ready = !0)));
  }),
  (AssetsLibrary.prototype.init = function (t, e) {
    "undefined" != typeof t && (this.path = t + ""),
      "undefined" != typeof e &&
        ((this.scale = parseFloat(e)), isNaN(this.scale) && (this.scale = 1));
  }),
  (AssetsLibrary.prototype.load = function (t, e, i, n) {
    (this.onload = t), (this.onloadprogress = e);
    var o = new ImagesPreloader(),
      a = [];
    for (var r in this.items) a.push(this.items[r]);
    "undefined" != typeof i && (o.minProgressVal = i),
      "undefined" != typeof n && (o.maxProgressVal = n),
      o.load(a, this.onLoadHandler, this.onLoadProgressHandler);
  }),
  (AssetsLibrary.prototype.onLoadProgressHandler = function (t) {
    "function" == typeof this.onloadprogress && this.onloadprogress(t);
  }),
  (AssetsLibrary.prototype.onLoadHandler = function (t) {
    this.loaded = !0;
    for (var e in t) {
      var i = t[e],
        n = this.items[e];
      (n.bitmap = i), n.normalize(this.scale);
    }
    "function" == typeof this.onload && this.onload(this.items);
  }),
  (AssetsLibrary.prototype.addAssets = function (t) {
    if ("undefined" != typeof t && "object" == typeof t)
      for (var e = 0; e < t.length; e++) {
        var i = t[e];
        (i.noscale = "undefined" == typeof i.noscale ? !1 : i.noscale),
          i.noscale || (i.src = "%SCALE%/" + i.src),
          this.addAsset(i);
      }
  }),
  (AssetsLibrary.prototype.addAsset = function (t, e, i, n, o, a) {
    function r(t) {
      var e = t.split("/");
      return (e = e.pop()), (e = e.split(".")), (e = e.shift() + "");
    }
    var s = null,
      l = null;
    "object" == typeof t &&
      1 == arguments.length &&
      ((e = t.name),
      (i = t.width || 0 / 0),
      (n = t.height || 0 / 0),
      (o = t.frames || 1),
      (a = t.layers || 1),
      (s = t.spriteClass || null),
      (l = t.properties || null),
      (t = t.src)),
      (t = t.replace("%SCALE%", "%PATH%/" + this.scale)),
      (t = t.replace("%PATH%", this.path)),
      "undefined" == typeof e && (e = r(t));
    var c = new Asset(e, t, i, n, o, a);
    if (((c.spriteClass = s), l))
      for (var h in l) "undefined" == typeof c[h] && (c[h] = l[h]);
    return (this.items[e] = c), c;
  }),
  (AssetsLibrary.prototype.addObject = function (t) {
    var e = this.addAsset(
      "%SCALE%/" + t.image,
      t.name,
      t.width * this.scale,
      t.height * this.scale,
      t.frames,
      t.layers
    );
    return e && (e.object = t), e;
  }),
  (AssetsLibrary.prototype.getAsset = function (t, e) {
    var i = null;
    if (
      ("undefined" != typeof this.items[t] &&
        this.items[t].bitmap &&
        ((e = "undefined" == typeof e ? !0 : e),
        (i = !e || this.items[t].ready ? this.items[t] : null)),
      !i)
    )
      throw new Error('Trying to get undefined asset "' + t + '"');
    return i;
  }),
  (AssetsLibrary.prototype.getSprite = function (name, params, spriteClass) {
    var mc = null,
      asset = null;
    try {
      asset = this.getAsset(name, !0);
    } catch (e) {
      asset = new Asset();
    }
    if (
      ((spriteClass =
        spriteClass || asset.spriteClass || this.spriteClass || Sprite),
      "string" == typeof spriteClass &&
        (spriteClass = window[spriteClass]
          ? window[spriteClass]
          : eval(spriteClass)),
      (mc =
        spriteClass.create && "function" == typeof spriteClass.create
          ? spriteClass.create(asset, this)
          : new spriteClass(
              asset.bitmap,
              asset.width,
              asset.height,
              asset.frames,
              asset.layers
            )),
      params && "object" == typeof params)
    )
      for (var prop in params) mc[prop] = params[prop];
    return mc;
  }),
  (AssetsLibrary.prototype.getBitmap = function (t) {
    try {
      var e = this.getAsset(t, !0);
      return e.bitmap;
    } catch (i) {
      return null;
    }
  }),
  (Vector.prototype.isZero = function () {
    return 0 == this.x && 0 == this.y;
  }),
  (Vector.prototype.clone = function () {
    return new Vector(this.x, this.y);
  }),
  (Vector.prototype.add = function (t) {
    return (this.x += t.x), (this.y += t.y), this;
  }),
  (Vector.prototype.subtract = function (t) {
    return (this.x -= t.x), (this.y -= t.y), this;
  }),
  (Vector.prototype.mult = function (t) {
    return (this.x *= t), (this.y *= t), this;
  }),
  (Vector.prototype.invert = function () {
    return this.mult(-1), this;
  }),
  (Vector.prototype.rotate = function (t, e) {
    "undefined" == typeof e && (e = new Vector(0, 0));
    var i = this.clone();
    return (
      i.subtract(e),
      (i.x = this.x * Math.cos(t) + this.y * Math.sin(t)),
      (i.y = this.x * -Math.sin(t) + this.y * Math.cos(t)),
      i.add(e),
      (this.x = i.x),
      (this.y = i.y),
      this
    );
  }),
  (Vector.prototype.normalize = function (t, e) {
    return (
      "undefined" == typeof e && (e = new Vector(0, 0)),
      this.subtract(e),
      this.rotate(-t),
      this
    );
  }),
  (Vector.prototype.getLength = function () {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }),
  (Vector.prototype.distanceTo = function (t) {
    var e = this.clone();
    return e.subtract(t), e.getLength();
  }),
  (Rectangle.prototype.clone = function () {
    return new Rectangle(
      this.center.x,
      this.center.y,
      this.width,
      this.height,
      this.angle
    );
  }),
  (Rectangle.prototype.refreshVertices = function () {
    var t = this.width / 2,
      e = this.height / 2;
    (this.vertices = []),
      this.vertices.push(new Vector(-t, e)),
      this.vertices.push(new Vector(t, e)),
      this.vertices.push(new Vector(t, -e)),
      this.vertices.push(new Vector(-t, -e)),
      (this.AABB = [this.center.clone(), this.center.clone()]);
    for (var i = 0; 4 > i; i++)
      this.vertices[i].rotate(-this.angle, this.center),
        this.vertices[i].x < this.AABB[0].x &&
          (this.AABB[0].x = this.vertices[i].x),
        this.vertices[i].x > this.AABB[1].x &&
          (this.AABB[1].x = this.vertices[i].x),
        this.vertices[i].y < this.AABB[0].y &&
          (this.AABB[0].y = this.vertices[i].y),
        this.vertices[i].y > this.AABB[1].y &&
          (this.AABB[1].y = this.vertices[i].y);
  }),
  (Rectangle.prototype.move = function (t, e) {
    this.center.add(new Vector(t, e)), this.refreshVertices();
  }),
  (Rectangle.prototype.rotate = function (t) {
    (this.angle += t), this.refreshVertices();
  }),
  (Rectangle.prototype.hitTestPoint = function (t) {
    var e = t.clone();
    return (
      e.normalize(-this.angle, this.center),
      Math.abs(e.x) <= this.width / 2 && Math.abs(e.y) <= this.height / 2
    );
  }),
  (Rectangle.prototype.hitTestRectangle = function (t) {
    var e,
      i,
      n,
      o = this.clone(),
      a = t.clone();
    return (
      o.move(-this.center.x, -this.center.y),
      a.move(-this.center.x, -this.center.y),
      a.center.rotate(this.angle),
      o.rotate(-this.angle),
      a.rotate(-this.angle),
      (e =
        Math.max(o.AABB[0].x, o.AABB[1].x, a.AABB[0].x, a.AABB[1].x) -
        Math.min(o.AABB[0].x, o.AABB[1].x, a.AABB[0].x, a.AABB[1].x)),
      (i = o.AABB[1].x - o.AABB[0].x),
      (n = a.AABB[1].x - a.AABB[0].x),
      e > i + n
        ? !1
        : ((e =
            Math.max(o.AABB[0].y, o.AABB[1].y, a.AABB[0].y, a.AABB[1].y) -
            Math.min(o.AABB[0].y, o.AABB[1].y, a.AABB[0].y, a.AABB[1].y)),
          (i = o.AABB[1].y - o.AABB[0].y),
          (n = a.AABB[1].y - a.AABB[0].y),
          e > i + n
            ? !1
            : (o.move(-a.center.x, -a.center.y),
              a.move(-a.center.x, -a.center.y),
              o.center.rotate(a.angle),
              o.refreshVertices(),
              o.rotate(-a.angle),
              a.rotate(-a.angle),
              (e =
                Math.max(o.AABB[0].x, o.AABB[1].x, a.AABB[0].x, a.AABB[1].x) -
                Math.min(o.AABB[0].x, o.AABB[1].x, a.AABB[0].x, a.AABB[1].x)),
              (i = o.AABB[1].x - o.AABB[0].x),
              (n = a.AABB[1].x - a.AABB[0].x),
              e > i + n
                ? !1
                : ((e =
                    Math.max(
                      o.AABB[0].y,
                      o.AABB[1].y,
                      a.AABB[0].y,
                      a.AABB[1].y
                    ) -
                    Math.min(
                      o.AABB[0].y,
                      o.AABB[1].y,
                      a.AABB[0].y,
                      a.AABB[1].y
                    )),
                  (i = o.AABB[1].y - o.AABB[0].y),
                  (n = a.AABB[1].y - a.AABB[0].y),
                  i + n >= e)))
    );
  });
var EventsManager = {};
(EventsManager.addEvent = function (t, e, i, n) {
  if (t.eventsListeners) {
    for (var o = 0; o < t.eventsListeners.length; o++)
      if (
        t.eventsListeners[o].type === e &&
        t.eventsListeners[o].callback === i
      )
        return;
    t.eventsListeners.push({ type: e, callback: i, once: !!n });
  }
}),
  (EventsManager.removeEvent = function (t, e, i) {
    if (t.eventsListeners) {
      t["on" + e] == i && (t["on" + e] = null);
      for (var n = 0; n < t.eventsListeners.length; n++)
        if (
          t.eventsListeners[n].type === e &&
          t.eventsListeners[n].callback === i
        )
          return void (t.eventsListeners = Utils.removeFromArray(
            t.eventsListeners,
            t.eventsListeners[n]
          ));
    }
  }),
  (EventsManager.dispatchEvent = function (t, e, i) {
    if (t.eventsListeners) {
      var n = !0;
      if ("function" == typeof t["on" + e] && ((n = t["on" + e](i)), n === !1))
        return !1;
      for (
        var o = [], a = 0;
        a < t.eventsListeners.length &&
        (t.eventsListeners[a].type !== e ||
          (t.eventsListeners[a].once && o.push(t.eventsListeners[a]),
          (n = t.eventsListeners[a].callback(i)),
          n !== !1));
        a++
      );
      for (a = 0; a < o.length; a++)
        EventsManager.removeEvent(t, e, o[a].callback);
      return n === !1 ? !1 : void 0;
    }
  }),
  (EventsManager.hasEventListener = function (t, e) {
    if (!t.eventsListeners) return !1;
    if (t["on" + e]) return !0;
    for (var i = 0; i < t.eventsListeners.length; i++)
      if (t.eventsListeners[i].type === e) return !0;
    return !1;
  }),
  (EventsManager.removeAllEventListeners = function (t, e) {
    if (t.eventsListeners) {
      "undefined" == typeof e
        ? (t.eventsListeners = [])
        : t["on" + e] && (t["on" + e] = null);
      for (var i = [], n = 0; n < t.eventsListeners.length; n++)
        t.eventsListeners[n].type !== e && i.push(t.eventsListeners[n]);
      t.eventsListeners = i;
    }
  }),
  (EventsProxy.prototype.addEventListener = function (t, e) {
    EventsManager.addEvent(this, t, e, !1);
  }),
  (EventsProxy.prototype.addEventListenerOnce = function (t, e) {
    EventsManager.addEvent(this, t, e, !0);
  }),
  (EventsProxy.prototype.removeEventListener = function (t, e) {
    EventsManager.removeEvent(this, t, e);
  }),
  (EventsProxy.prototype.dispatchEvent = function (t, e) {
    return EventsManager.dispatchEvent(this, t, e);
  }),
  (EventsProxy.prototype.hasEventListener = function (t) {
    return EventsManager.hasEventListener(this, t);
  }),
  (EventsProxy.prototype.removeAllEventListeners = function (t) {
    EventsManager.removeAllEventListeners(this, t);
  });
var Easing = {};
(Easing.back = {
  easeIn: function (t, e, i, n) {
    var o = 1.70158;
    return i * (t /= n) * t * ((o + 1) * t - o) + e;
  },
  easeOut: function (t, e, i, n) {
    var o = 1.70158;
    return i * ((t = t / n - 1) * t * ((o + 1) * t + o) + 1) + e;
  },
  easeInOut: function (t, e, i, n) {
    var o = 1.70158;
    return (t /= n / 2) < 1
      ? (i / 2) * t * t * (((o *= 1.525) + 1) * t - o) + e
      : (i / 2) * ((t -= 2) * t * (((o *= 1.525) + 1) * t + o) + 2) + e;
  },
}),
  (Easing.bounce = {
    easeIn: function (t, e, i, n) {
      return i - Easing.bounce.easeOut(n - t, 0, i, n) + e;
    },
    easeOut: function (t, e, i, n) {
      return (t /= n) < 1 / 2.75
        ? 7.5625 * i * t * t + e
        : 2 / 2.75 > t
        ? i * (7.5625 * (t -= 1.5 / 2.75) * t + 0.75) + e
        : 2.5 / 2.75 > t
        ? i * (7.5625 * (t -= 2.25 / 2.75) * t + 0.9375) + e
        : i * (7.5625 * (t -= 2.625 / 2.75) * t + 0.984375) + e;
    },
    easeInOut: function (t, e, i, n) {
      return n / 2 > t
        ? 0.5 * Easing.bounce.easeIn(2 * t, 0, i, n) + e
        : 0.5 * Easing.bounce.easeOut(2 * t - n, 0, i, n) + 0.5 * i + e;
    },
  }),
  (Easing.circular = {
    easeIn: function (t, e, i, n) {
      return -i * (Math.sqrt(1 - (t /= n) * t) - 1) + e;
    },
    easeOut: function (t, e, i, n) {
      return i * Math.sqrt(1 - (t = t / n - 1) * t) + e;
    },
    easeInOut: function (t, e, i, n) {
      return (t /= n / 2) < 1
        ? (-i / 2) * (Math.sqrt(1 - t * t) - 1) + e
        : (i / 2) * (Math.sqrt(1 - (t -= 2) * t) + 1) + e;
    },
  }),
  (Easing.cubic = {
    easeIn: function (t, e, i, n) {
      return i * (t /= n) * t * t + e;
    },
    easeOut: function (t, e, i, n) {
      return i * ((t = t / n - 1) * t * t + 1) + e;
    },
    easeInOut: function (t, e, i, n) {
      return (t /= n / 2) < 1
        ? (i / 2) * t * t * t + e
        : (i / 2) * ((t -= 2) * t * t + 2) + e;
    },
  }),
  (Easing.elastic = {
    easeIn: function (t, e, i, n) {
      if (0 == i) return e;
      var o = 1.70158,
        a = 0,
        r = 1 * i;
      return 0 == t
        ? e
        : 1 == (t /= n)
        ? e + i
        : (a || (a = 0.3 * n),
          r < Math.abs(i)
            ? ((r = 1 * i), (o = a / 4))
            : (o = (a / (2 * Math.PI)) * Math.asin(i / r)),
          -(
            r *
            Math.pow(2, 10 * (t -= 1)) *
            Math.sin((2 * (t * n - o) * Math.PI) / a)
          ) + e);
    },
    easeOut: function (t, e, i, n) {
      if (0 == i) return e;
      var o = 1.70158,
        a = 0,
        r = 1 * i;
      return 0 == t
        ? e
        : 1 == (t /= n)
        ? e + i
        : (a || (a = 0.3 * n),
          r < Math.abs(i)
            ? ((r = 1 * i), (o = a / 4))
            : (o = (a / (2 * Math.PI)) * Math.asin(i / r)),
          r * Math.pow(2, -10 * t) * Math.sin((2 * (t * n - o) * Math.PI) / a) +
            i +
            e);
    },
    easeInOut: function (t, e, i, n) {
      if (0 == i) return e;
      var o = 1.70158,
        a = 0,
        r = 1 * i;
      return 0 == t
        ? e
        : 2 == (t /= n / 2)
        ? e + i
        : (a || (a = 0.3 * n * 1.5),
          r < Math.abs(i)
            ? ((r = 1 * i), (o = a / 4))
            : (o = (a / (2 * Math.PI)) * Math.asin(i / r)),
          1 > t
            ? -0.5 *
                r *
                Math.pow(2, 10 * (t -= 1)) *
                Math.sin((2 * (t * n - o) * Math.PI) / a) +
              e
            : r *
                Math.pow(2, -10 * (t -= 1)) *
                Math.sin((2 * (t * n - o) * Math.PI) / a) *
                0.5 +
              i +
              e);
    },
  }),
  (Easing.exponential = {
    easeIn: function (t, e, i, n) {
      return 0 == t ? e : i * Math.pow(2, 10 * (t / n - 1)) + e;
    },
    easeOut: function (t, e, i, n) {
      return t == n ? e + i : i * (-Math.pow(2, (-10 * t) / n) + 1) + e;
    },
    easeInOut: function (t, e, i, n) {
      return 0 == t
        ? e
        : t == n
        ? e + i
        : (t /= n / 2) < 1
        ? (i / 2) * Math.pow(2, 10 * (t - 1)) + e
        : (i / 2) * (-Math.pow(2, -10 * --t) + 2) + e;
    },
  }),
  (Easing.linear = {
    easeIn: function (t, e, i, n) {
      return (i * t) / n + e;
    },
    easeOut: function (t, e, i, n) {
      return (i * t) / n + e;
    },
    easeInOut: function (t, e, i, n) {
      return (i * t) / n + e;
    },
  }),
  (Easing.quadratic = {
    easeIn: function (t, e, i, n) {
      return i * (t /= n) * t + e;
    },
    easeOut: function (t, e, i, n) {
      return -i * (t /= n) * (t - 2) + e;
    },
    easeInOut: function (t, e, i, n) {
      return (t /= n / 2) < 1
        ? (i / 2) * t * t + e
        : (-i / 2) * (--t * (t - 2) - 1) + e;
    },
  }),
  (Easing.quartic = {
    easeIn: function (t, e, i, n) {
      return i * (t /= n) * t * t * t + e;
    },
    easeOut: function (t, e, i, n) {
      return -i * ((t = t / n - 1) * t * t * t - 1) + e;
    },
    easeInOut: function (t, e, i, n) {
      return (t /= n / 2) < 1
        ? (i / 2) * t * t * t * t + e
        : (-i / 2) * ((t -= 2) * t * t * t - 2) + e;
    },
  }),
  (Easing.quintic = {
    easeIn: function (t, e, i, n) {
      return i * (t /= n) * t * t * t * t + e;
    },
    easeOut: function (t, e, i, n) {
      return i * ((t = t / n - 1) * t * t * t * t + 1) + e;
    },
    easeInOut: function (t, e, i, n) {
      return (t /= n / 2) < 1
        ? (i / 2) * t * t * t * t * t + e
        : (i / 2) * ((t -= 2) * t * t * t * t + 2) + e;
    },
  }),
  (Easing.sine = {
    easeIn: function (t, e, i, n) {
      return -i * Math.cos((t / n) * (Math.PI / 2)) + i + e;
    },
    easeOut: function (t, e, i, n) {
      return i * Math.sin((t / n) * (Math.PI / 2)) + e;
    },
    easeInOut: function (t, e, i, n) {
      return (-i / 2) * (Math.cos((Math.PI * t) / n) - 1) + e;
    },
  }),
  (Easing.smoothstep = {
    easeIn: function (t, e, i, n) {
      var o = t / n / 2;
      return 2 * o * o * (3 - 2 * o) * i + e;
    },
    easeOut: function (t, e, i, n) {
      var o = (t / n + 1) / 2;
      return (2 * o * o * (3 - 2 * o) - 1) * i + e;
    },
    easeInOut: function (t, e, i, n) {
      var o = t / n;
      return o * o * (3 - 2 * o) * i + e;
    },
  }),
  Utils.extend(Tween, EventsProxy),
  (Tween.prototype.onchange = null),
  (Tween.prototype.onfinish = null),
  (Tween.prototype.onrewind = null),
  (Tween.prototype.play = function () {
    return (this.playing = !0), this.tick(0), this;
  }),
  (Tween.prototype.pause = function () {
    return (this.playing = !1), this;
  }),
  (Tween.prototype.rewind = function () {
    return (this._pos = -1), this;
  }),
  (Tween.prototype.forward = function () {
    return (this._pos = this.duration), this;
  }),
  (Tween.prototype.stop = function () {
    return this.pause(), this.rewind(), this;
  }),
  (Tween.prototype.updateValue = function (t) {
    return this.obj ? (this.obj[this.prop] = t) : (this.prop = t), this;
  }),
  (Tween.prototype.tick = function (t) {
    if (!this.playing) return !1;
    if (
      (t || (t = 0),
      Tween.STEP_TYPE == Tween.STEP_BY_FRAME ? this._pos++ : (this._pos += t),
      this._pos < 0)
    )
      return !1;
    if (this._pos > this.duration) {
      if (!this.autoRewind) return this.finish();
      (this._pos -= this.duration),
        this.hasEventListener("rewind") &&
          this.dispatchEvent("rewind", { target: this, value: this._pos });
    }
    var e =
      this.start == this.end
        ? 1 * this.start
        : this.callback(
            this._pos,
            this.start,
            this.end - this.start,
            this.duration
          );
    return (
      this.updateValue(e),
      this.hasEventListener("change") &&
        this.dispatchEvent("change", { target: this, value: e }),
      !1
    );
  }),
  (Tween.prototype.finish = function () {
    return (
      this.stop(),
      this.updateValue(this.end),
      !(
        this.hasEventListener("finish") &&
        this.dispatchEvent("finish", { target: this, value: this.end }) === !1
      )
    );
  }),
  (Tween.STEP_BY_FRAME = 0),
  (Tween.STEP_BY_TIME = 1),
  (Tween.STEP_TYPE = Tween.STEP_BY_FRAME),
  Utils.extend(DisplayObjectContainer, EventsProxy),
  (DisplayObjectContainer.prototype.objectsCounter = 0),
  (DisplayObjectContainer.prototype.scaleX = 1),
  (DisplayObjectContainer.prototype.scaleY = 1),
  (DisplayObjectContainer.prototype.opacity = 1),
  (DisplayObjectContainer.prototype.x = 0),
  (DisplayObjectContainer.prototype.y = 0),
  (DisplayObjectContainer.prototype.width = 0),
  (DisplayObjectContainer.prototype.height = 0),
  (DisplayObjectContainer.prototype.skewX = 0),
  (DisplayObjectContainer.prototype.skewY = 0),
  (DisplayObjectContainer.prototype.rotation = 0),
  (DisplayObjectContainer.prototype.parent = null),
  (DisplayObjectContainer.prototype.cropChildren = !1),
  (DisplayObjectContainer.prototype.hitArea = null),
  (DisplayObjectContainer.prototype.fillColor = null),
  (DisplayObjectContainer.prototype.fillLinearGradient = null),
  (DisplayObjectContainer.prototype.fillRadialGradient = null),
  (DisplayObjectContainer.prototype.fillPattern = null),
  (DisplayObjectContainer.prototype.getAbsoluteRotation = function () {
    return (
      this.rotation + (this.parent ? this.parent.getAbsoluteRotation() : 0)
    );
  }),
  (DisplayObjectContainer.prototype.getAbsoluteOpacity = function () {
    return this.opacity * (this.parent ? this.parent.getAbsoluteOpacity() : 1);
  }),
  (DisplayObjectContainer.prototype.getAbsoluteScaleX = function () {
    return this.scaleX * (this.parent ? this.parent.getAbsoluteScaleX() : 1);
  }),
  (DisplayObjectContainer.prototype.getAbsoluteScaleY = function () {
    return this.scaleY * (this.parent ? this.parent.getAbsoluteScaleY() : 1);
  }),
  (DisplayObjectContainer.prototype.getAbsoluteSkewX = function () {
    return this.skewX + (this.parent ? this.parent.getAbsoluteSkewX() : 0);
  }),
  (DisplayObjectContainer.prototype.getAbsoluteSkewY = function () {
    return this.skewY + (this.parent ? this.parent.getAbsoluteSkewY() : 0);
  }),
  (DisplayObjectContainer.prototype.getTransformProps = function () {
    return {
      x: this.x,
      y: this.y,
      scaleX: this.scaleX,
      scaleY: this.scaleY,
      skewX: this.skewX,
      skewY: this.skewY,
      rotation: this.rotation,
    };
  }),
  (DisplayObjectContainer.prototype.setTransformProps = function (t) {
    for (var e in t) this[e] = t[e];
  }),
  (DisplayObjectContainer.prototype.prepareCanvas = function (t) {
    var e = t.getContext("2d");
    e.save();
    var i = this.x,
      n = this.y;
    this.ignoreViewport ||
      this.parent != this.stage ||
      ((i -= this.stage.viewport.x), (n -= this.stage.viewport.y)),
      (i *= Utils.globalScale),
      (n *= Utils.globalScale),
      e.transform(1, this.skewX, this.skewY, 1, i, n),
      e.rotate(this.rotation),
      e.scale(this.scaleX, this.scaleY),
      (e.globalAlpha = this.getAbsoluteOpacity());
  }),
  (DisplayObjectContainer.prototype.moveCanvasAnchor = function (t, e) {
    var i = e ? 1 : -1;
    (0 != this.anchor.x || 0 != this.anchor.y) &&
      t
        .getContext("2d")
        .translate(
          this.anchor.x * Utils.globalScale * i,
          this.anchor.y * Utils.globalScale * i
        );
  }),
  (DisplayObjectContainer.prototype.restoreCanvas = function (t) {
    t.getContext("2d").restore();
  }),
  (DisplayObjectContainer.prototype.prepareCanvasShadow = function (t, e) {
    if (this.shadowColor) {
      var i = t.getContext("2d");
      if ((e || i.save(), 0 != this.rotation)) {
        var n =
            Math.sqrt(
              this.shadowOffsetX * this.shadowOffsetX +
                this.shadowOffsetY +
                this.shadowOffsetY
            ) * Utils.globalScale,
          o =
            Math.atan2(this.shadowOffsetY, this.shadowOffsetX) + this.rotation;
        (i.shadowOffsetX = Math.cos(o) * n),
          (i.shadowOffsetY = Math.sin(o) * n);
      } else
        (i.shadowOffsetX = this.shadowOffsetX * Utils.globalScale),
          (i.shadowOffsetY = this.shadowOffsetY * Utils.globalScale);
      (i.shadowColor = this.shadowColor),
        (i.shadowBlur = this.shadowBlur * Utils.globalScale);
    }
  }),
  (DisplayObjectContainer.prototype.restoreCanvasShadow = function (t) {
    this.shadowColor && this.restoreCanvas(t);
  }),
  (DisplayObjectContainer.prototype.render = function (t, e, i) {
    var n =
      this.visible && this.objects.length && this.cropChildren && this.stage;
    if (n) {
      var o = t;
      t = this.stage.transformBuffer;
      var a = this.getAbsolutePosition(),
        r = a.x,
        s = a.y;
      this.ignoreViewport ||
        this.parent != this.stage ||
        ((r -= this.stage.viewport.x), (s -= this.stage.viewport.y)),
        (r *= Utils.globalScale),
        (s *= Utils.globalScale);
      var l = t.getContext("2d");
      l.save(),
        l.transform(1, 0, 0, 1, r, s),
        l.clearRect(
          (-this.width / 2 - this.anchor.x) * Utils.globalScale - 1,
          (-this.height / 2 - this.anchor.y) * Utils.globalScale - 1,
          this.width * Utils.globalScale + 2,
          this.height * Utils.globalScale + 2
        );
    }
    for (var c = 0; c < this.objects.length; c++) {
      var h = this.objects[c];
      h.destroy ? (this.removeChild(h), c--) : h.visible && h.render(t, e, i);
    }
    n &&
      (o
        .getContext("2d")
        .drawImage(
          t,
          (a.x - this.anchor.x - this.width / 2) * Utils.globalScale,
          (a.y - this.anchor.y - this.height / 2) * Utils.globalScale,
          this.width * Utils.globalScale,
          this.height * Utils.globalScale,
          (-this.width / 2 - this.anchor.x) * Utils.globalScale,
          (-this.height / 2 - this.anchor.y) * Utils.globalScale,
          this.width * Utils.globalScale,
          this.height * Utils.globalScale
        ),
      t.getContext("2d").restore());
  }),
  (DisplayObjectContainer.prototype.getX = function () {
    return Math.round(this.x * Utils.globalScale);
  }),
  (DisplayObjectContainer.prototype.getY = function () {
    return Math.round(this.y * Utils.globalScale);
  }),
  (DisplayObjectContainer.prototype.getWidth = function () {
    return this.width * Math.abs(this.getAbsoluteScaleX()) * Utils.globalScale;
  }),
  (DisplayObjectContainer.prototype.getHeight = function () {
    return this.height * Math.abs(this.getAbsoluteScaleY()) * Utils.globalScale;
  }),
  (DisplayObjectContainer.prototype.getPosition = function () {
    return { x: this.x, y: this.y };
  }),
  (DisplayObjectContainer.prototype.setPosition = function (t, e) {
    return "undefined" == typeof e &&
      "undefined" != typeof t.x &&
      "undefined" != typeof t.y
      ? this.setPosition(t.x, t.y)
      : ((this.x = parseFloat(t)), void (this.y = parseFloat(e)));
  }),
  (DisplayObjectContainer.prototype.setPropScale = function (t) {
    this.scaleX = this.scaleY = 1 * t;
  }),
  (DisplayObjectContainer.prototype.getAnchor = function () {
    return this.anchor;
  }),
  (DisplayObjectContainer.prototype.setAnchor = function (t, e) {
    return "undefined" == typeof e &&
      "undefined" != typeof t.x &&
      "undefined" != typeof t.y
      ? this.setAnchor(t.x, t.y)
      : ((this.anchor.x = parseFloat(t)), void (this.anchor.y = parseFloat(e)));
  }),
  (DisplayObjectContainer.prototype.alignAnchor = function (t, e) {
    return (
      (t = parseInt(t)),
      isNaN(t) && (t = DisplayObjectContainer.ANCHOR_ALIGN_CENTER),
      0 > t && (t = DisplayObjectContainer.ANCHOR_ALIGN_LEFT),
      t > 0 && (t = DisplayObjectContainer.ANCHOR_ALIGN_RIGHT),
      (e = parseInt(e)),
      isNaN(e) && (e = DisplayObjectContainer.ANCHOR_VALIGN_MIDDLE),
      0 > e && (e = DisplayObjectContainer.ANCHOR_VALIGN_TOP),
      e > 0 && (e = DisplayObjectContainer.ANCHOR_VALIGN_BOTTOM),
      (this.anchor.x = (this.width * t) / 2),
      (this.anchor.y = (this.height * e) / 2),
      this.getAnchor()
    );
  }),
  (DisplayObjectContainer.prototype.getAbsoluteAnchor = function () {
    return this.getPosition();
  }),
  (DisplayObjectContainer.prototype.getRelativeCenter = function () {
    var t = this.getAnchor(),
      e = this.getAbsoluteRotation(),
      i = { x: t.x, y: t.y };
    return (
      0 == e || (0 == i.x && 0 == i.y)
        ? ((i.x = -(i.x * this.getAbsoluteScaleX())),
          (i.y = -(i.y * this.getAbsoluteScaleY())))
        : ((i = new Vector(
            -i.x * this.getAbsoluteScaleX(),
            -i.y * this.getAbsoluteScaleY()
          )),
          i.rotate(-e)),
      i
    );
  }),
  (DisplayObjectContainer.prototype.getAbsolutePosition = function () {
    var t = { x: this.x, y: this.y };
    if (this.parent) {
      var e = this.parent.getAbsolutePosition(),
        i = this.parent.getAbsoluteRotation();
      if (0 != i) {
        var n = new Vector(
          t.x * this.parent.getAbsoluteScaleX(),
          t.y * this.parent.getAbsoluteScaleY()
        );
        n.rotate(-i), (t.x = e.x + n.x), (t.y = e.y + n.y);
      } else
        (t.x = e.x + t.x * this.parent.getAbsoluteScaleX()),
          (t.y = e.y + t.y * this.parent.getAbsoluteScaleY());
    }
    return t;
  }),
  (DisplayObjectContainer.prototype.getAbsoluteCenter = function () {
    var t = this.getAbsolutePosition(),
      e = this.getRelativeCenter();
    return (t.x += e.x), (t.y += e.y), t;
  }),
  (DisplayObjectContainer.prototype.getCenter = function () {
    return this.getAbsoluteCenter();
  }),
  (DisplayObjectContainer.prototype.getIgnoreViewport = function () {
    return (
      this.ignoreViewport || (this.parent && this.parent.getIgnoreViewport())
    );
  }),
  (DisplayObjectContainer.prototype.getHitAreaRectangle = function () {
    var t = this.getHitArea();
    if (!t) return this.getDrawRectangle();
    t.rotation || (t.rotation = 0);
    var e = this.getAbsoluteRotation() + t.rotation,
      i = this.getAbsoluteScaleX(),
      n = this.getAbsoluteScaleY(),
      o = this.getCenter(),
      a = new Rectangle(0, 0, t.width * Math.abs(i), t.height * Math.abs(n), e);
    if (0 != e) {
      var r = new Vector(t.x * i, t.y * n);
      r.rotate(-e), a.move(o.x + r.x, o.y + r.y);
    } else a.move(o.x + t.x * i, o.y + t.x * n);
    return a;
  }),
  (DisplayObjectContainer.prototype.getDrawRectangle = function () {
    var t = this.getCenter(),
      e = new Rectangle(
        0,
        0,
        this.width * Math.abs(this.getAbsoluteScaleX()),
        this.height * Math.abs(this.getAbsoluteScaleY()),
        this.getAbsoluteRotation()
      );
    return e.move(t.x, t.y), e;
  }),
  (DisplayObjectContainer.prototype.getAABBRectangle = function () {
    var t = this.getDrawRectangle(),
      e = t.AABB[1].x - t.AABB[0].x,
      i = t.AABB[1].y - t.AABB[0].y;
    return new Rectangle(t.AABB[0].x + e / 2, t.AABB[0].y + i / 2, e, i, 0);
  }),
  (DisplayObjectContainer.prototype.getFullAABBRectangle = function () {
    for (var t = [this.getAABBRectangle()], e = 0; e < this.objects.length; e++)
      t.push(this.objects[e].getFullAABBRectangle());
    var i = [
      { x: Number.MAX_VALUE, y: Number.MAX_VALUE },
      { x: Number.MIN_VALUE, y: Number.MIN_VALUE },
    ];
    for (e = 0; e < t.length; e++) {
      var n = t[e];
      (i[0].x = Math.min(i[0].x, n.AABB[0].x)),
        (i[0].y = Math.min(i[0].y, n.AABB[0].y)),
        (i[1].x = Math.max(i[1].x, n.AABB[1].x)),
        (i[1].y = Math.max(i[1].y, n.AABB[1].y));
    }
    var o = i[1].x - i[0].x,
      a = i[1].y - i[0].y;
    return new Rectangle(i[0].x + o / 2, i[0].y + a / 2, o, a, 0);
  }),
  (DisplayObjectContainer.prototype.cacheAsBitmap = function () {
    var t = this.x,
      e = this.y,
      i = this.rotation,
      n = this.parent;
    (this.rotation = 0), (this.parent = null);
    var o = this.getAABBRectangle(),
      a = this.getFullAABBRectangle();
    (this.x =
      o.AABB[0].x -
      a.AABB[0].x +
      (this.width / 2 + this.anchor.x) * this.scaleX),
      (this.y =
        o.AABB[0].y -
        a.AABB[0].y +
        (this.height / 2 + this.anchor.y) * this.scaleY);
    var r = document.createElement("canvas");
    return (
      (r.width = a.width * Utils.globalScale),
      (r.height = a.height * Utils.globalScale),
      this.render(r, !0, 0),
      this.render(r, !1, 0),
      (this.parent = n),
      (this.x = t),
      (this.y = e),
      (this.rotation = i),
      r
    );
  }),
  (DisplayObjectContainer.prototype.localToGlobal = function (t, e) {
    var i =
      "object" == typeof t &&
      "undefined" != typeof t.x &&
      "undefined" != typeof t.y
        ? new Vector(t.x + 0, t.y + 0)
        : new Vector(t, e);
    return (
      i.rotate(this.getAbsoluteRotation()).add(this.getAbsolutePosition()), i
    );
  }),
  (DisplayObjectContainer.prototype.globalToLocal = function (t, e) {
    var i =
      "object" == typeof t &&
      "undefined" != typeof t.x &&
      "undefined" != typeof t.y
        ? new Vector(t.x + 0, t.y + 0)
        : new Vector(t, e);
    return (
      i.subtract(this.getAbsolutePosition()).rotate(this.getAbsoluteRotation()),
      i
    );
  }),
  (DisplayObjectContainer.prototype.localToLocal = function (t, e, i) {
    return i.globalToLocal(this.localToGlobal(t, e));
  }),
  (DisplayObjectContainer.prototype.swapChildren = function (t, e) {
    var i = t.zIndex;
    t.setZIndex(e.zIndex), e.setZIndex(i);
  }),
  (DisplayObjectContainer.prototype.findMaxZIndex = function () {
    for (var t = -1, e = !1, i = 0; i < this.objects.length; i++)
      this.objects[i].zIndex > t && ((t = this.objects[i].zIndex), (e = i));
    return { index: e, zIndex: t };
  }),
  (DisplayObjectContainer.prototype.findMinZIndex = function () {
    for (var t = -1, e = !1, i = 0; i < this.objects.length; i++)
      0 == i && ((t = this.objects[i].zIndex), (e = 0)),
        this.objects[i].zIndex < t && ((t = this.objects[i].zIndex), (e = i));
    return { index: e, zIndex: t };
  }),
  (DisplayObjectContainer.prototype.addChild = function (t) {
    var e = this.findMaxZIndex(),
      i = t.zIndex;
    return (
      (t.zIndex = e.index !== !1 ? e.zIndex + 1 : 0),
      this.objectsCounter++,
      (t.uid = this.objectsCounter),
      (t.parent = this),
      t.setStage(this.stage),
      this.objects.push(t),
      0 != i && this.setChildZIndex(t, ~~i),
      t.hasEventListener("add") && t.dispatchEvent("add", { target: t }),
      t
    );
  }),
  (DisplayObjectContainer.prototype.addChildAt = function (t, e) {
    return this.addChild(t), this.setChildZIndex(t, ~~e), t;
  }),
  (DisplayObjectContainer.prototype.contains = function (t, e) {
    for (var i = 0; i < this.objects.length; i++) {
      if (this.objects[i] == t) return !0;
      if (e && this.objects[i].contains(t, e)) return !0;
    }
    return !1;
  }),
  (DisplayObjectContainer.prototype.setStage = function (t) {
    this.stage = t;
    for (var e = 0; e < this.objects.length; e++) this.objects[e].setStage(t);
  }),
  (DisplayObjectContainer.prototype.removeChild = function (t) {
    t &&
      this.objects.indexOf(t) >= 0 &&
      (t.stage && t.stage.clearObjectTweens(t),
      t.clear(),
      t.hasEventListener("remove") && t.dispatchEvent("remove", { target: t }),
      t.removeAllEventListeners(),
      (t.parent = null),
      (t.stage = null),
      (this.objects = Utils.removeFromArray(this.objects, t)));
  }),
  (DisplayObjectContainer.prototype.setChildZIndex = function (t, e) {
    (t.zIndex = e),
      (this.objects = this.objects.sort(function (t, e) {
        return t.zIndex == e.zIndex
          ? t.uid > e.uid
            ? 1
            : -1
          : t.zIndex > e.zIndex
          ? 1
          : -1;
      }));
  }),
  (DisplayObjectContainer.prototype.getHitArea = function () {
    return this.hitArea
      ? (this.hitArea.rotation || (this.hitArea.rotation = 0), this.hitArea)
      : { x: 0, y: 0, width: this.width, height: this.height, rotation: 0 };
  }),
  (DisplayObjectContainer.prototype.hitTest = function (t, e) {
    if (
      (e || (e = this),
      0 == t.getAbsoluteRotation() && 0 == e.getAbsoluteRotation())
    ) {
      var i = t.getCenter(),
        n = e.getCenter(),
        o = t.width * Math.abs(t.getAbsoluteScaleX()),
        a = t.height * Math.abs(t.getAbsoluteScaleY()),
        r = e.width * Math.abs(e.getAbsoluteScaleX()),
        s = e.height * Math.abs(e.getAbsoluteScaleY()),
        l = i.x - o / 2,
        c = i.y - a / 2,
        h = n.x - r / 2,
        m = n.y - s / 2,
        p = Math.max(c, m),
        u = Math.max(l, h),
        d = Math.min(l + o, h + r),
        y = Math.min(c + a, m + s),
        b = d - u,
        _ = y - p;
      return b > 0 && _ > 0;
    }
    var g = t.getDrawRectangle(),
      f = e.getDrawRectangle();
    return g.hitTestRectangle(f);
  }),
  (DisplayObjectContainer.prototype.hitTestPointObject = function (
    t,
    e,
    i,
    n,
    o
  ) {
    var a, r, s, l, c, h, m, p, u;
    "boolean" == typeof t.pixelCheck && (n = t.pixelCheck);
    var d = t.getHitArea();
    (s = d.width * Math.abs(t.getAbsoluteScaleX())),
      (l = d.height * Math.abs(t.getAbsoluteScaleY()));
    var y = t.getAbsoluteCenter();
    if (
      ((a = y.x + d.x - s / 2),
      (r = y.y + d.y - l / 2),
      (c = e),
      (h = i),
      t.ignoreViewport ||
        ((c += this.stage.viewport.x), (h += this.stage.viewport.y)),
      (p = !1),
      t.getAbsoluteRotation() + d.rotation == 0
        ? c >= a && h >= r && a + s >= c && r + l >= h && (p = !0)
        : ((m = t.getHitAreaRectangle()),
          m.hitTestPoint(new Vector(c, h)) && (p = !0)),
      p && n)
    ) {
      (this.stage.buffer.width = this.stage.canvas.width),
        (this.stage.buffer.height = this.stage.canvas.height),
        this.stage.clearScreen(this.stage.buffer);
      var b = t.getTransformProps(),
        _ = t.parent,
        g = t.getAbsolutePosition();
      (t.x = g.x),
        (t.y = g.y),
        (t.scaleX = t.getAbsoluteScaleX()),
        (t.scaleY = t.getAbsoluteScaleY()),
        (t.skewX = t.getAbsoluteSkewX()),
        (t.skewY = t.getAbsoluteSkewY()),
        (t.rotation = t.getAbsoluteRotation()),
        (t.parent = null),
        t.render(this.stage.buffer, t["static"], 0);
      var f = Math.floor(e * Utils.globalScale),
        v = Math.floor(i * Utils.globalScale);
      (u = this.stage.buffer.getContext("2d").getImageData(f, v, 1, 1)),
        0 == u.data[3] && (p = !1),
        t.setTransformProps(b),
        (t.parent = _);
    }
    return !p && o && t.dragged && (p = !0), p;
  }),
  (DisplayObjectContainer.prototype.getObjectsStackByCoord = function (
    t,
    e,
    i,
    n
  ) {
    for (var o, a = [], r = this.objects.length - 1; r >= 0; r--)
      this.objects[r].visible &&
        ((o = this.objects[r]),
        o.objects &&
          o.objects.length &&
          (a = a.concat(o.getObjectsStackByCoord(t, e, i, n))),
        this.hitTestPointObject(o, t, e, i, n) && a.push(o));
    return a;
  }),
  (DisplayObjectContainer.prototype.getObjectsUnderPoint = function (t, e, i) {
    var n = this.getAbsolutePosition();
    return this.getObjectsStackByCoord(n.x + t, n.y + e, !!i);
  }),
  (DisplayObjectContainer.prototype.getObjectUnderPoint = function (t, e, i) {
    var n = this.getObjectsUnderPoint(t, e, i);
    return n[0];
  }),
  (DisplayObjectContainer.prototype.doDrag = function (t, e) {
    for (var i = 0; i < this.objects.length; i++) this.objects[i].doDrag(t, e);
    if (this.dragged) {
      var n = t,
        o = e;
      this.ignoreViewport ||
        ((n += this.stage.viewport.x), (o += this.stage.viewport.y)),
        (n -= this.dragX),
        (o -= this.dragY);
      var a = this.parent.globalToLocal(n, o);
      (this.x = a.x), (this.y = a.y);
    }
  }),
  (DisplayObjectContainer.prototype.checkMouseOut = function (t, e) {
    for (var i = this.objects.length - 1; i >= 0; i--)
      if (this.objects[i].checkMouseOut(t, e) === !1) return;
    if (this.mouseOn && t.indexOf(this) < 0) {
      this.mouseOn = !1;
      var n = this.stage.finalizeMouseCoords(this, e);
      return this.dispatchEvent("mouseout", { target: this, x: n.x, y: n.y });
    }
  }),
  (DisplayObjectContainer.prototype.getMaxZIndexInStack = function (t) {
    for (var e = -1, i = 0, n = 0; n < t.length; n++)
      t[n].zIndex > e && ((e = t[n].zIndex), (i = n));
    return i;
  }),
  (DisplayObjectContainer.prototype.sortStack = function (t, e) {
    return t.sort(function (t, i) {
      return t.zIndex == i.zIndex
        ? e
          ? t.uid < i.uid
            ? 1
            : -1
          : t.uid > i.uid
          ? 1
          : -1
        : e
        ? t.zIndex < i.zIndex
          ? 1
          : -1
        : t.zIndex > i.zIndex
        ? 1
        : -1;
    });
  }),
  (DisplayObjectContainer.prototype.clear = function () {
    for (; this.objects.length; ) this.removeChild(this.objects[0]);
  }),
  (DisplayObjectContainer.prototype.getFillStyle = function (t) {
    var e,
      i = null;
    if (this.fillLinearGradient) {
      e = t
        .getContext("2d")
        .createLinearGradient(
          this.fillLinearGradient.x0 * Utils.globalScale,
          this.fillLinearGradient.y0 * Utils.globalScale,
          this.fillLinearGradient.x1 * Utils.globalScale,
          this.fillLinearGradient.y1 * Utils.globalScale
        );
      for (var n = 0; n < this.fillLinearGradient.points.length; n++)
        e.addColorStop(
          this.fillLinearGradient.points[n].point,
          this.fillLinearGradient.points[n].color
        );
      i = e;
    } else if (this.fillRadialGradient) {
      for (
        e = t
          .getContext("2d")
          .createRadialGradient(
            this.fillRadialGradient.x0 * Utils.globalScale,
            this.fillRadialGradient.y0 * Utils.globalScale,
            this.fillRadialGradient.r0 * Utils.globalScale,
            this.fillRadialGradient.x1 * Utils.globalScale,
            this.fillRadialGradient.y1 * Utils.globalScale,
            this.fillRadialGradient.r1 * Utils.globalScale
          ),
          n = 0;
        n < this.fillRadialGradient.points.length;
        n++
      )
        e.addColorStop(
          this.fillRadialGradient.points[n].point,
          this.fillRadialGradient.points[n].color
        );
      i = e;
    } else
      i = this.fillPattern
        ? t
            .getContext("2d")
            .createPattern(this.fillPattern.img, this.fillPattern.repeat)
        : this.fillColor;
    return i;
  }),
  (DisplayObjectContainer.prototype.set = function (t) {
    for (var e in t) this[e] = t[e];
  }),
  (DisplayObjectContainer.ANCHOR_ALIGN_LEFT = -1),
  (DisplayObjectContainer.ANCHOR_ALIGN_CENTER = 0),
  (DisplayObjectContainer.ANCHOR_ALIGN_RIGHT = 1),
  (DisplayObjectContainer.ANCHOR_VALIGN_TOP = -1),
  (DisplayObjectContainer.ANCHOR_VALIGN_MIDDLE = 0),
  (DisplayObjectContainer.ANCHOR_VALIGN_BOTTOM = 1);
var ANCHOR_ALIGN_LEFT = DisplayObjectContainer.ANCHOR_ALIGN_LEFT,
  ANCHOR_ALIGN_CENTER = DisplayObjectContainer.ANCHOR_ALIGN_CENTER,
  ANCHOR_ALIGN_RIGHT = DisplayObjectContainer.ANCHOR_ALIGN_RIGHT,
  ANCHOR_VALIGN_TOP = DisplayObjectContainer.ANCHOR_VALIGN_TOP,
  ANCHOR_VALIGN_MIDDLE = DisplayObjectContainer.ANCHOR_VALIGN_MIDDLE,
  ANCHOR_VALIGN_BOTTOM = DisplayObjectContainer.ANCHOR_VALIGN_BOTTOM;
Utils.extend(DisplayObject, DisplayObjectContainer),
  (DisplayObject.prototype.uid = 0),
  (DisplayObject.prototype.stage = null),
  (DisplayObject.prototype.shadowColor = null),
  (DisplayObject.prototype.shadowOffsetX = 0),
  (DisplayObject.prototype.shadowOffsetY = 0),
  (DisplayObject.prototype.shadowBlur = 0),
  (DisplayObject.prototype.zIndex = 0),
  (DisplayObject.prototype.visible = !0),
  (DisplayObject.prototype["static"] = !1),
  (DisplayObject.prototype.ignoreViewport = !1),
  (DisplayObject.prototype.destroy = !1),
  (DisplayObject.prototype.dragged = !1),
  (DisplayObject.prototype.dragX = 0),
  (DisplayObject.prototype.dragY = 0),
  (DisplayObject.prototype.mouseOn = !1),
  (DisplayObject.prototype.allowDebugDrawing = !0),
  (DisplayObject.prototype.pixelCheck = null),
  (DisplayObject.prototype.onmouseover = null),
  (DisplayObject.prototype.onmouseout = null),
  (DisplayObject.prototype.onmousedown = null),
  (DisplayObject.prototype.onmouseup = null),
  (DisplayObject.prototype.onclick = null),
  (DisplayObject.prototype.oncontextmenu = null),
  (DisplayObject.prototype.onmousemove = null),
  (DisplayObject.prototype.onprerender = null),
  (DisplayObject.prototype.onenterframe = null),
  (DisplayObject.prototype.onrender = null),
  (DisplayObject.prototype.onadd = null),
  (DisplayObject.prototype.onremove = null),
  (DisplayObject.prototype.onbox2dsync = null),
  (DisplayObject.prototype.setStatic = function (t, e) {
    if (((t = Boolean(t)), !e))
      for (var i = 0; i < this.objects.length; i++)
        this.objects[i].setStatic(t);
    return this["static"] != t
      ? ((this["static"] = t), this.stage && this.stage.refreshBackground(), !0)
      : !1;
  }),
  (DisplayObject.prototype.startDrag = function (t, e) {
    (this.dragged = !0), (this.dragX = t), (this.dragY = e);
  }),
  (DisplayObject.prototype.stopDrag = function () {
    (this.dragged = !1), (this.dragX = 0), (this.dragY = 0);
  }),
  (DisplayObject.prototype.removeTweens = function () {
    this.stage && this.stage.clearObjectTweens(this);
  }),
  (DisplayObject.prototype.addTween = function (t, e, i, n, o, a) {
    if (!this.stage) return null;
    var r = this[t];
    if (isNaN(r)) return null;
    var s = this.stage.createTween(this, t, r, e, i, n);
    return (s.onchange = a), (s.onfinish = o), s;
  }),
  (DisplayObject.prototype.moveTo = function (t, e, i, n, o, a) {
    if (((i = ~~i), 0 >= i))
      return (
        this.setPosition(t, e),
        o && o({ target: new Tween(this, "y", e, e, i, n) }),
        this
      );
    var r,
      s = [];
    this.x != t && ((r = this.addTween("x", t, i, n)), r && s.push(r)),
      this.y != e && ((r = this.addTween("y", e, i, n)), r && s.push(r));
    var l = s.length;
    if (l > 0) {
      (s[l - 1].onchange = a), (s[l - 1].onfinish = o);
      for (var c = 0; l > c; c++) s[c].play();
    } else o && o({ target: new Tween(this, "y", e, e, i, n) });
    return this;
  }),
  (DisplayObject.prototype.moveBy = function (t, e, i, n, o, a) {
    return this.moveTo(this.x + t, this.y + e, i, n, o, a);
  }),
  (DisplayObject.prototype.fadeTo = function (t, e, i, n, o) {
    e = ~~e;
    var a = null;
    return (
      0 >= e
        ? (this.opacity = t)
        : this.opacity != t &&
          ((a = this.addTween("opacity", t, e, i, n, o)), a && a.play()),
      !a && n && n({ target: new Tween(this, "opacity", t, t, e, i) }),
      this
    );
  }),
  (DisplayObject.prototype.fadeBy = function (t, e, i, n, o) {
    var a = Math.max(0, Math.min(1, this.opacity + t));
    return this.fadeTo(a, e, i, n, o);
  }),
  (DisplayObject.prototype.rotateTo = function (t, e, i, n, o) {
    e = ~~e;
    var a = null;
    return (
      0 >= e
        ? (this.rotation = t)
        : ((a = this.addTween("rotation", t, e, i, n, o)), a && a.play()),
      !a && n && n({ target: new Tween(this, "rotation", t, t, e, i) }),
      this
    );
  }),
  (DisplayObject.prototype.rotateBy = function (t, e, i, n, o) {
    return this.rotateTo(this.rotation + t, e, i, n, o);
  }),
  (DisplayObject.prototype.skewXTo = function (t, e, i, n, o) {
    e = ~~e;
    var a = null;
    return (
      0 >= e
        ? (this.skewX = t)
        : ((a = this.addTween("skewX", t, e, i, n, o)), a && a.play()),
      !a && n && n({ target: new Tween(this, "skewX", t, t, e, i) }),
      this
    );
  }),
  (DisplayObject.prototype.skewXBy = function (t, e, i, n, o) {
    return this.skewXTo(this.skewX + t, e, i, n, o);
  }),
  (DisplayObject.prototype.skewYTo = function (t, e, i, n, o) {
    e = ~~e;
    var a = null;
    return (
      0 >= e
        ? (this.skewY = t)
        : ((a = this.addTween("skewY", t, e, i, n, o)), a && a.play()),
      !a && n && n({ target: new Tween(this, "skewY", t, t, e, i) }),
      this
    );
  }),
  (DisplayObject.prototype.skewYBy = function (t, e, i, n, o) {
    return this.skewYTo(this.skewY + t, e, i, n, o);
  }),
  (DisplayObject.prototype.scaleTo = function (t, e, i, n, o) {
    if (((e = ~~e), 0 >= e))
      return (
        (this.scaleX = this.scaleY = t),
        n && n({ target: new Tween(this, "scaleY", t, t, e, i) }),
        this
      );
    var a,
      r = [];
    this.scaleX != t &&
      ((a = this.addTween("scaleX", t, e, i)), a && r.push(a)),
      this.scaleY != t &&
        ((a = this.addTween("scaleY", t, e, i)), a && r.push(a));
    var s = r.length;
    if (s > 0) {
      (r[s - 1].onchange = o), (r[s - 1].onfinish = n);
      for (var l = 0; s > l; l++) r[l].play();
    } else n && n({ target: new Tween(this, "scaleY", t, t, e, i) });
    return this;
  }),
  (DisplayObject.prototype.setZIndex = function (t) {
    (this.zIndex = ~~t),
      this.parent && this.parent.setChildZIndex(this, this.zIndex);
  }),
  (DisplayObject.prototype.hitTestPoint = function (t, e, i, n) {
    return this.stage ? this.stage.hitTestPointObject(this, t, e, i, n) : !1;
  }),
  (DisplayObject.prototype.setRelativePosition = function (t, e, i, n) {
    switch (((t = t || 0), (e = e || 0), i)) {
      case "right":
        t = this.stage.screenWidth - t;
        break;
      case "left":
        break;
      default:
        t = this.stage.screenWidth / 2 + t;
    }
    switch (n) {
      case "bottom":
        e = this.stage.screenHeight - e;
        break;
      case "top":
        break;
      default:
        e = this.stage.screenHeight / 2 + e;
    }
    this.setPosition(t, e);
  }),
  (DisplayObject.prototype.debugDraw = function () {
    if (this.visible && this.allowDebugDrawing) {
      var t = this.getAbsolutePosition(),
        e = this.getCenter(),
        i = this.getDrawRectangle(),
        n = this.getAABBRectangle();
      stage.drawCircle(t.x, t.y, 1, 1, "rgba(255,0,0,0.9)"),
        stage.drawCircle(e.x, e.y, 1, 1, "rgba(0,255,0,0.9)"),
        stage.drawLine(t.x, t.y, e.x, e.y, 1, "rgba(255,255,255,0.5)"),
        stage.drawPolygon(i.vertices, 0.5, "rgba(255,0,255,0.5)", 1),
        stage.drawLine(
          n.vertices[0].x,
          n.vertices[0].y,
          n.vertices[2].x,
          n.vertices[2].y,
          1,
          "rgba(255,255,255,0.5)"
        ),
        stage.drawLine(
          n.vertices[2].x,
          n.vertices[0].y,
          n.vertices[0].x,
          n.vertices[2].y,
          1,
          "rgba(255,255,255,0.5)"
        ),
        stage.drawPolygon(n.vertices, 0.5, "rgba(255,255,255,0.5)");
    }
  }),
  (DisplayObject.prototype.fixChildrenParent = function () {
    for (var t = 0; t < this.objects.length; t++)
      (this.objects[t].parent = this), this.objects[t].fixChildrenParent();
  }),
  (DisplayObject.prototype.clone = function () {
    var t = Utils.clone(this);
    return t.fixChildrenParent(), t;
  }),
  (DisplayObject.prototype.safeRemove = function () {
    this.destroy = !0;
  }),
  Utils.extend(Graphics, DisplayObject),
  (Graphics.prototype.x = 0),
  (Graphics.prototype.y = 0),
  (Graphics.prototype.color = "#000"),
  (Graphics.prototype.lineWidth = 1),
  (Graphics.prototype.lineDash = null),
  (Graphics.prototype.render = function (t, e, i) {
    !!this["static"] == !!e &&
      this.hasEventListener("render") &&
      this.dispatchEvent("render", { target: this, canvas: t, delta: i }),
      Utils.callSuperMethod(Graphics, this, "render", t, e, i);
  }),
  (Graphics.prototype.preparePath = function (t) {
    this.moveCanvasAnchor(t), this.prepareCanvasShadow(t);
    var e = t.getContext("2d");
    if (
      (e.beginPath(),
      (e.strokeStyle = this.lineWidth > 0 ? this.color : "transparent"),
      (e.lineWidth = this.lineWidth * Utils.globalScale),
      (e.globalAlpha = this.getAbsoluteOpacity()),
      (e.fillStyle = this.getFillStyle(t)),
      this.lineDash && e.setLineDash)
    ) {
      for (var i = [], n = 0; n < this.lineDash.length; n++)
        i.push(this.lineDash[n] * Utils.globalScale);
      e.setLineDash(i);
    }
  }),
  (Graphics.prototype.removeShadow = function (t) {
    var e = t.getContext("2d");
    (e.shadowColor = ""),
      (e.shadowBlur = 0),
      (e.shadowOffsetX = 0),
      (e.shadowOffsetY = 0);
  }),
  (Graphics.prototype.finalizeCanvas = function (t) {
    var e = t.getContext("2d");
    (this.fillColor ||
      this.fillLinearGradient ||
      this.fillRadialGradient ||
      this.fillPattern) &&
      (e.fill(), this.color && this.lineWidth && this.removeShadow(t)),
      e.stroke(),
      this.restoreCanvasShadow(t),
      this.moveCanvasAnchor(t, !0);
  }),
  (Graphics.prototype.resetView = function () {
    (this.color = "transparent"),
      (this.fillColor = null),
      (this.fillLinearGradient = null),
      (this.fillRadialGradient = null),
      (this.fillPattern = null);
  }),
  (Graphics.circle = function (t, e, i) {
    Utils.callSuperConstructor(Graphics.circle, this),
      (this.x = t),
      (this.y = e),
      (this.radius = i),
      (this.width = 2 * i),
      (this.height = 2 * i);
  }),
  Utils.extend(Graphics.circle, Graphics),
  (Graphics.circle.prototype.render = function (t, e, i) {
    this.prepareCanvas(t),
      !!this["static"] == !!e &&
        0 != this.opacity &&
        (this.preparePath(t),
        t
          .getContext("2d")
          .arc(0, 0, this.radius * Utils.globalScale, 0, 2 * Math.PI),
        this.finalizeCanvas(t)),
      Utils.callSuperMethod(Graphics.circle, this, "render", t, e, i),
      this.restoreCanvas(t);
  }),
  (Graphics.line = function (t, e, i, n) {
    Utils.callSuperConstructor(Graphics.line, this),
      (this.x1 = t),
      (this.x2 = i),
      (this.y1 = e),
      (this.y2 = n);
  }),
  Utils.extend(Graphics.line, Graphics),
  (Graphics.line.prototype.render = function (t, e, i) {
    if ((this.prepareCanvas(t), !!this["static"] == !!e && 0 != this.opacity)) {
      this.preparePath(t);
      var n = t.getContext("2d");
      n.moveTo(this.x1 * Utils.globalScale, this.y1 * Utils.globalScale),
        n.lineTo(this.x2 * Utils.globalScale, this.y2 * Utils.globalScale),
        this.finalizeCanvas(t);
    }
    Utils.callSuperMethod(Graphics.line, this, "render", t, e, i),
      this.restoreCanvas(t);
  }),
  (Graphics.rectangle = function (t, e, i, n) {
    Utils.callSuperConstructor(Graphics.rectangle, this),
      (this.x = t),
      (this.y = e),
      (this.width = i),
      (this.height = n);
  }),
  Utils.extend(Graphics.rectangle, Graphics),
  (Graphics.rectangle.prototype.render = function (t, e, i) {
    this.prepareCanvas(t),
      !!this["static"] == !!e &&
        0 != this.opacity &&
        (this.preparePath(t),
        t
          .getContext("2d")
          .rect(
            (-this.width / 2) * Utils.globalScale,
            (-this.height / 2) * Utils.globalScale,
            this.width * Utils.globalScale,
            this.height * Utils.globalScale
          ),
        this.finalizeCanvas(t)),
      Utils.callSuperMethod(Graphics.rectangle, this, "render", t, e, i),
      this.restoreCanvas(t);
  }),
  (Graphics.arc = function (t, e, i, n, o, a) {
    Utils.callSuperConstructor(Graphics.arc, this),
      (this.x = t),
      (this.y = e),
      (this.radius = i),
      (this.startAngle = n),
      (this.endAngle = o),
      (this.antiClockWise = a),
      (this.width = 2 * i),
      (this.height = 2 * i);
  }),
  Utils.extend(Graphics.arc, Graphics),
  (Graphics.arc.prototype.render = function (t, e, i) {
    this.prepareCanvas(t),
      !!this["static"] == !!e &&
        0 != this.opacity &&
        (this.preparePath(t),
        t
          .getContext("2d")
          .arc(
            0,
            0,
            this.radius * Utils.globalScale,
            this.startAngle,
            this.endAngle,
            this.antiClockWise
          ),
        this.finalizeCanvas(t)),
      Utils.callSuperMethod(Graphics.arc, this, "render", t, e, i),
      this.restoreCanvas(t);
  }),
  (Graphics.polygon = function (t) {
    if (!t || t.length < 2) throw Error("Invalid parameters");
    Utils.callSuperConstructor(Graphics.polygon, this), (this.points = t);
    for (
      var e = Number.MAX_VALUE,
        i = Number.MAX_VALUE,
        n = Number.MIN_VALUE,
        o = Number.MIN_VALUE,
        a = 0;
      a < t.length;
      a++
    )
      t[a].x < e && (e = t[a].x),
        t[a].y < i && (i = t[a].y),
        t[a].x > n && (n = t[a].x),
        t[a].y > o && (o = t[a].y);
    (this.width = n - e), (this.height = o - i);
  }),
  Utils.extend(Graphics.polygon, Graphics),
  (Graphics.polygon.prototype.render = function (t, e, i) {
    if ((this.prepareCanvas(t), !!this["static"] == !!e && 0 != this.opacity)) {
      this.preparePath(t);
      var n = t.getContext("2d");
      n.moveTo(
        this.points[0].x * Utils.globalScale,
        this.points[0].y * Utils.globalScale
      );
      for (var o = 1; o < this.points.length; o++)
        n.lineTo(
          this.points[o].x * Utils.globalScale,
          this.points[o].y * Utils.globalScale
        );
      n.lineTo(
        this.points[0].x * Utils.globalScale,
        this.points[0].y * Utils.globalScale
      ),
        this.finalizeCanvas(t);
    }
    Utils.callSuperMethod(Graphics.polygon, this, "render", t, e, i),
      this.restoreCanvas(t);
  }),
  (Graphics.text = function (t, e, i) {
    Utils.callSuperConstructor(Graphics.text, this),
      (this.x = t),
      (this.y = e),
      (this.text = i),
      (this.align = Graphics.text.ALIGN_LEFT),
      (this.valign = Graphics.text.VALIGN_MIDDLE),
      (this.style = "normal"),
      (this.size = 10),
      (this.font = "sans-serif"),
      (this.lineHeight = 10),
      (this.maxWidth = 0),
      (this.maxWidthType = Graphics.text.MAX_WIDTH_WORD_WRAP),
      (this.fitToParent = !1);
  }),
  Utils.extend(Graphics.text, Graphics),
  (Graphics.text.ALIGN_LEFT = "left"),
  (Graphics.text.ALIGN_CENTER = "center"),
  (Graphics.text.ALIGN_RIGHT = "right"),
  (Graphics.text.VALIGN_TOP = "top"),
  (Graphics.text.VALIGN_MIDDLE = "middle"),
  (Graphics.text.VALIGN_BOTTOM = "bottom"),
  (Graphics.text.MAX_WIDTH_WORD_WRAP = 0),
  (Graphics.text.MAX_WIDTH_FIT = 1),
  (Graphics.text.LINES_DELIMITER = "\n"),
  (Graphics.text.prototype.preparePath = function (t) {
    Utils.callSuperMethod(Graphics.text, this, "preparePath", t);
    var e = t.getContext("2d");
    (e.font =
      this.style +
      " " +
      Math.floor(this.size * Utils.globalScale) +
      "px " +
      this.font),
      (e.textAlign = this.align),
      (e.textBaseline = this.valign);
  }),
  (Graphics.text.prototype.getRect = function (t, e, i) {
    i || (this.prepareCanvas(t), this.preparePath(t)), e || (e = this.text);
    var n = t.getContext("2d").measureText(e);
    return i || (this.finalizeCanvas(t), this.restoreCanvas(t)), n;
  }),
  (Graphics.text.prototype.getLines = function (t) {
    var e,
      i,
      n,
      o,
      a,
      r,
      s = this.text + "",
      l = this.maxWidth;
    if (
      (this.fitToParent &&
        (0 == l || this.parent.width < l) &&
        (l = this.parent.width),
      l > 0 && this.maxWidthType == Graphics.text.MAX_WIDTH_WORD_WRAP)
    ) {
      for (
        o = s.split(Graphics.text.LINES_DELIMITER), a = [], r = [], i = 0;
        i < o.length;
        i++
      ) {
        for (n = o[i].split(" "), r = [n[0]], e = 1; e < n.length; e++)
          this.getRect(t, r.join(" ") + " " + n[e], !0).width /
            Utils.globalScale >
          l
            ? (a.push(r.join(" ")), (r = [n[e]]))
            : r.push(n[e]);
        a.push(r.join(" "));
      }
      s = a.join(Graphics.text.LINES_DELIMITER);
    }
    return (a = s.split(Graphics.text.LINES_DELIMITER));
  }),
  (Graphics.text.prototype.render = function (t, e, i) {
    if (
      (this.prepareCanvas(t),
      !!this["static"] == !!e && 0 != this.opacity && this.text)
    ) {
      this.preparePath(t);
      var n = this.getLines(t),
        o = 0;
      this.valign == Graphics.text.VALIGN_MIDDLE &&
        n.length > 1 &&
        (o = -(n.length * this.lineHeight) / 2),
        this.valign == Graphics.text.VALIGN_BOTTOM &&
          n.length > 1 &&
          (o = -(n.length * this.lineHeight)),
        (o *= Utils.globalScale);
      var a = 0;
      this.maxWidthType == Graphics.text.MAX_WIDTH_FIT &&
        ((a = this.maxWidth),
        this.fitToParent &&
          (0 == a || this.parent.width < a) &&
          (a = this.parent.width)),
        (a *= Utils.globalScale);
      for (var r = 0; r < n.length; r++) {
        var s = t.getContext("2d");
        (this.fillColor ||
          this.fillLinearGradient ||
          this.fillRadialGradient ||
          this.fillPattern) &&
          (a
            ? s.fillText(
                n[r],
                0,
                o + r * this.lineHeight * Utils.globalScale,
                a
              )
            : s.fillText(n[r], 0, o + r * this.lineHeight * Utils.globalScale)),
          this.color &&
            this.lineWidth > 0 &&
            (this.removeShadow(t),
            a
              ? s.strokeText(
                  n[r],
                  0,
                  o + r * this.lineHeight * Utils.globalScale,
                  a
                )
              : s.strokeText(
                  n[r],
                  0,
                  o + r * this.lineHeight * Utils.globalScale
                ),
            this.prepareCanvasShadow(t, !0));
      }
      this.finalizeCanvas(t);
    }
    Utils.callSuperMethod(Graphics.text, this, "render", t, e, i),
      this.restoreCanvas(t);
  }),
  (Graphics.free = function () {
    (this.commands = []), Utils.callSuperConstructor(Graphics.free, this);
  }),
  Utils.extend(Graphics.free, Graphics),
  (Graphics.free.prototype.clear = function () {
    (this.commands = []), Utils.callSuperMethod(Graphics.free, this, "clear");
  }),
  (Graphics.free.prototype.beginPath = function () {
    return this.commands.push({ command: "beginPath" }), this;
  }),
  (Graphics.free.prototype.stroke = function () {
    return this.commands.push({ command: "stroke" }), this;
  }),
  (Graphics.free.prototype.setStrokeStyle = function (t) {
    return this.commands.push({ command: "setStrokeStyle", style: t }), this;
  }),
  (Graphics.free.prototype.setFillStyle = function (t) {
    return this.commands.push({ command: "setFillStyle", style: t }), this;
  }),
  (Graphics.free.prototype.fill = function () {
    return this.commands.push({ command: "fill" }), this;
  }),
  (Graphics.free.prototype.moveTo = function (t, e) {
    return this.commands.push({ command: "moveTo", x: t, y: e }), this;
  }),
  (Graphics.free.prototype.lineTo = function (t, e) {
    return this.commands.push({ command: "lineTo", x: t, y: e }), this;
  }),
  (Graphics.free.prototype.arc = function (t, e, i, n, o, a) {
    return (
      this.commands.push({
        command: "arc",
        x: t,
        y: e,
        radius: i,
        startAngle: n,
        endAngle: o,
        antiClockWise: a,
      }),
      this
    );
  }),
  (Graphics.free.prototype.circle = function (t, e, i) {
    return (
      this.commands.push({ command: "circle", x: t, y: e, radius: i }), this
    );
  }),
  (Graphics.free.prototype.rect = function (t, e, i, n) {
    return (
      this.commands.push({
        command: "circle",
        x: t,
        y: e,
        width: i,
        height: n,
      }),
      this
    );
  }),
  (Graphics.free.prototype.polygon = function (t) {
    return this.commands.push({ command: "polygon", points: t }), this;
  }),
  (Graphics.free.prototype.executeCommand = function (t, e) {
    var i = t.getContext("2d");
    switch (e.command) {
      case "beginPath":
        i.beginPath();
        break;
      case "stroke":
        i.stroke();
        break;
      case "fill":
        i.fill();
        break;
      case "setStrokeStyle":
        i.strokeStyle = this.lineWidth > 0 ? e.style : "transparent";
        break;
      case "setFillStyle":
        i.fillStyle = e.style;
        break;
      case "moveTo":
        i.moveTo(e.x * Utils.globalScale, e.y * Utils.globalScale);
        break;
      case "lineTo":
        i.lineTo(e.x * Utils.globalScale, e.y * Utils.globalScale);
        break;
      case "arc":
        i.arc(
          e.x * Utils.globalScale,
          e.y * Utils.globalScale,
          e.radius * Utils.globalScale,
          e.startAngle,
          e.endAngle,
          e.antiClockWise
        );
        break;
      case "circle":
        i.arc(
          e.x * Utils.globalScale,
          e.y * Utils.globalScale,
          e.radius * Utils.globalScale,
          0,
          2 * Math.PI
        );
        break;
      case "rect":
        i.rect(
          (e.x - e.width / 2) * Utils.globalScale,
          (e.y - e.height / 2) * Utils.globalScale,
          e.width * Utils.globalScale,
          e.height * Utils.globalScale
        );
        break;
      case "polygon":
        i.moveTo(
          e.points[0].x * Utils.globalScale,
          e.points[0].y * Utils.globalScale
        );
        for (var n = 1; n < e.points.length; n++)
          i.lineTo(
            e.points[n].x * Utils.globalScale,
            e.points[n].y * Utils.globalScale
          );
        i.lineTo(
          e.points[0].x * Utils.globalScale,
          e.points[0].y * Utils.globalScale
        );
    }
  }),
  (Graphics.free.prototype.executeCommands = function (t) {
    for (var e = 0; e < this.commands.length; e++)
      this.executeCommand(t, this.commands[e]);
  }),
  (Graphics.free.prototype.render = function (t, e, i) {
    this.prepareCanvas(t),
      !!this["static"] == !!e &&
        0 != this.opacity &&
        (this.preparePath(t), this.executeCommands(t), this.finalizeCanvas(t)),
      Utils.callSuperMethod(Graphics.free, this, "render", t, e, i),
      this.restoreCanvas(t);
  });
var BitmapsCache = {};
(BitmapsCache.bitmaps = {}),
  (BitmapsCache.cache = function (t) {
    if (!(t && t instanceof Image)) return t;
    if (BitmapsCache.bitmaps[t.src]) return BitmapsCache.bitmaps[t.src];
    var e = document.createElement("canvas");
    (e.width = t.width), (e.height = t.height);
    var i = e.getContext("2d");
    return (
      i.drawImage(t, 0, 0, t.width, t.height, 0, 0, t.width, t.height),
      (BitmapsCache.bitmaps[t.src] = e),
      e
    );
  });
var ImageFilter = {};
(ImageFilter.cache = {}),
  (ImageFilter.getFromCache = function (t, e, i) {
    if (!(e instanceof Image)) return null;
    if (!ImageFilter.cache[t]) return null;
    for (var n = ImageFilter.cache[t], o = 0; o < n.length; o++) {
      var a = n[o];
      if (a.src == e.src) {
        for (var r = !0, s = 0; s < i.length; s++)
          if (i[s] != a.args[s]) {
            r = !1;
            break;
          }
        if (r) return a.cns;
      }
    }
    return null;
  }),
  (ImageFilter.putToCache = function (t, e, i, n) {
    if (e instanceof Image && "string" == typeof t) {
      var o = { src: e.src, args: i, cns: n };
      ImageFilter.cache[t] || (ImageFilter.cache[t] = []),
        ImageFilter.cache[t].push(o);
    }
  }),
  (ImageFilter.apply = function (t, e) {
    if (
      !(
        t instanceof Image ||
        t instanceof HTMLImageElement ||
        t instanceof HTMLCanvasElement
      )
    )
      throw new Error("Incorrect bitmap. Must be Image or Canvas.");
    var i = e;
    if (
      ("string" == typeof e && (i = ImageFilter.filter[e]),
      "function" != typeof i)
    )
      throw new Error("Incorrect filter " + e);
    for (var n = [], o = 2; o < arguments.length; o++) n.push(arguments[o]);
    var a = ImageFilter.getFromCache(e, t, n);
    if (a) return a;
    var r = document.createElement("canvas");
    (r.width = t.width), (r.height = t.height);
    var s = r.getContext("2d");
    s.drawImage(t, 0, 0, t.width, t.height, 0, 0, t.width, t.height);
    var l = i.apply(
      ImageFilter.filter[e],
      [s.getImageData(0, 0, r.width, r.height)].concat(n)
    );
    return s.putImageData(l, 0, 0), ImageFilter.putToCache(e, t, n, r), r;
  }),
  (ImageFilter.clearCache = function () {
    ImageFilter.cache = {};
  }),
  (ImageFilter.filter = {}),
  (ImageFilter.filter.grayscale = function (t) {
    for (var e = 0; e < t.data.length; e += 4) {
      var i =
        0.2126 * t.data[e] + 0.7152 * t.data[e + 1] + 0.0722 * t.data[e + 2];
      (t.data[e] = i), (t.data[e + 1] = i), (t.data[e + 2] = i);
    }
    return t;
  }),
  (ImageFilter.filter.discolor = function (t) {
    for (var e = 0; e < t.data.length; e += 4) {
      var i = (t.data[e] + t.data[e + 1] + t.data[e + 2]) / 2;
      (t.data[e] = i), (t.data[e + 1] = i), (t.data[e + 2] = i);
    }
    return t;
  }),
  (ImageFilter.filter.brightness = function (t, e) {
    e *= 255;
    for (var i = 0; i < t.data.length; i += 4)
      (t.data[i] = Math.min(t.data[i] + e, 255)),
        (t.data[i + 1] = Math.min(t.data[i + 1] + e, 255)),
        (t.data[i + 2] = Math.min(t.data[i + 2] + e, 255));
    return t;
  }),
  (ImageFilter.filter.tint = function (t, e, i, n) {
    for (var o = 0; o < t.data.length; o += 4)
      t.data[o] + 3 &&
        ((t.data[o] = e), (t.data[o + 1] = i), (t.data[o + 2] = n));
    return t;
  }),
  (ImageFilter.filter.invert = function (t) {
    for (var e = 0; e < t.data.length; e += 4)
      (t.data[e] = 255 - t.data[e]),
        (t.data[e + 1] = 255 - t.data[e + 1]),
        (t.data[e + 2] = 255 - t.data[e + 2]);
    return t;
  }),
  (ImageFilter.filter.multiply = function (t, e, i, n) {
    for (var o = 0; o < t.data.length; o += 4)
      (t.data[o] = (t.data[o] * e) / 255),
        (t.data[o + 1] = (t.data[o + 1] * i) / 255),
        (t.data[o + 2] = (t.data[o + 2] * n) / 255);
    return t;
  }),
  (ImageFilter.filter.sepia = function (t) {
    for (var e = 0; e < t.data.length; e += 4) {
      var i = 0.3 * t.data[e] + 0.59 * t.data[e + 1] + 0.11 * t.data[e + 2];
      (t.data[e] = i + 100),
        (t.data[e + 1] = i + 50),
        (t.data[e + 2] = i + 255);
    }
    return t;
  }),
  (ImageFilter.filter.sepia2 = function (t) {
    for (var e = 0; e < t.data.length; e += 4) {
      var i = t.data[e],
        n = t.data[e + 1],
        o = t.data[e + 2];
      (t.data[e] = (0.393 * i + 0.769 * n + 0.189 * o) / 1.351),
        (t.data[e + 1] = (0.349 * i + 0.686 * n + 0.168 * o) / 1.203),
        (t.data[e + 2] = (0.272 * i + 0.534 * n + 0.131 * o) / 2.14);
    }
    return t;
  }),
  (ImageFilter.filter.add = function (t, e, i, n) {
    for (var o = 0; o < t.data.length; o += 4)
      (t.data[o] = Math.min(t.data[o] + e, 255)),
        (t.data[o + 1] = Math.min(t.data[o + 1] + i, 255)),
        (t.data[o + 2] = Math.min(t.data[o + 2] + n, 255));
    return t;
  }),
  (ImageFilter.filter.screen = function (t, e, i, n) {
    for (var o = 0; o < t.data.length; o += 4)
      (t.data[o] = 1 - (1 - t.data[o]) * (1 - e)),
        (t.data[o + 1] = 1 - (1 - t.data[o + 1]) * (1 - i)),
        (t.data[o + 2] = 1 - (1 - t.data[o + 2]) * (1 - n));
    return t;
  }),
  (ImageFilter.filter.diff = function (t, e, i, n) {
    for (var o = 0; o < t.data.length; o += 4)
      (t.data[o] = Math.abs(t.data[o] - e)),
        (t.data[o + 1] = Math.abs(t.data[o + 1] - i)),
        (t.data[o + 2] = Math.abs(t.data[o + 2] - n));
    return t;
  }),
  (ImageFilter.filter.darken = function (t, e, i, n) {
    for (var o = 0; o < t.data.length; o += 4)
      (t.data[o] = Math.min(t.data[o], e)),
        (t.data[o + 1] = Math.min(t.data[o + 1], i)),
        (t.data[o + 2] = Math.min(t.data[o + 2], n));
    return t;
  }),
  (ImageFilter.filter.lighten = function (t, e, i, n) {
    for (var o = 0; o < t.data.length; o += 4)
      (t.data[o] = Math.max(t.data[o], e)),
        (t.data[o + 1] = Math.max(t.data[o + 1], i)),
        (t.data[o + 2] = Math.max(t.data[o + 2], n));
    return t;
  }),
  (ImageFilter.filter.subtract = function (t, e, i, n) {
    for (var o = 0; o < t.data.length; o += 4)
      (t.data[o] = Math.max(t.data[o] - e, 0)),
        (t.data[o + 1] = Math.max(t.data[o + 1] - i, 0)),
        (t.data[o + 2] = Math.max(t.data[o + 2] - n, 0));
    return t;
  }),
  (ImageFilter.filter.blur = function (t, e, i) {
    return (
      (e = e || 5),
      (t = i
        ? ImageFilter.filter.blur.rgba(t, e)
        : ImageFilter.filter.blur.rgb(t, e))
    );
  }),
  (ImageFilter.filter.blur.mulTable = [
    512, 512, 456, 512, 328, 456, 335, 512, 405, 328, 271, 456, 388, 335, 292,
    512, 454, 405, 364, 328, 298, 271, 496, 456, 420, 388, 360, 335, 312, 292,
    273, 512, 482, 454, 428, 405, 383, 364, 345, 328, 312, 298, 284, 271, 259,
    496, 475, 456, 437, 420, 404, 388, 374, 360, 347, 335, 323, 312, 302, 292,
    282, 273, 265, 512, 497, 482, 468, 454, 441, 428, 417, 405, 394, 383, 373,
    364, 354, 345, 337, 328, 320, 312, 305, 298, 291, 284, 278, 271, 265, 259,
    507, 496, 485, 475, 465, 456, 446, 437, 428, 420, 412, 404, 396, 388, 381,
    374, 367, 360, 354, 347, 341, 335, 329, 323, 318, 312, 307, 302, 297, 292,
    287, 282, 278, 273, 269, 265, 261, 512, 505, 497, 489, 482, 475, 468, 461,
    454, 447, 441, 435, 428, 422, 417, 411, 405, 399, 394, 389, 383, 378, 373,
    368, 364, 359, 354, 350, 345, 341, 337, 332, 328, 324, 320, 316, 312, 309,
    305, 301, 298, 294, 291, 287, 284, 281, 278, 274, 271, 268, 265, 262, 259,
    257, 507, 501, 496, 491, 485, 480, 475, 470, 465, 460, 456, 451, 446, 442,
    437, 433, 428, 424, 420, 416, 412, 408, 404, 400, 396, 392, 388, 385, 381,
    377, 374, 370, 367, 363, 360, 357, 354, 350, 347, 344, 341, 338, 335, 332,
    329, 326, 323, 320, 318, 315, 312, 310, 307, 304, 302, 299, 297, 294, 292,
    289, 287, 285, 282, 280, 278, 275, 273, 271, 269, 267, 265, 263, 261, 259,
  ]),
  (ImageFilter.filter.blur.shgTable = [
    9, 11, 12, 13, 13, 14, 14, 15, 15, 15, 15, 16, 16, 16, 16, 17, 17, 17, 17,
    17, 17, 17, 18, 18, 18, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 19, 19,
    19, 19, 19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20,
    20, 20, 20, 20, 20, 20, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21,
    21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 21, 22, 22, 22, 22, 22,
    22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22,
    22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 22, 23, 23, 23, 23, 23, 23,
    23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23,
    23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 23,
    23, 23, 23, 23, 23, 23, 23, 23, 23, 23, 24, 24, 24, 24, 24, 24, 24, 24, 24,
    24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24,
    24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24,
    24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24, 24,
    24, 24, 24, 24, 24, 24, 24, 24,
  ]),
  (ImageFilter.filter.blur.getStack = function () {
    return { r: 0, g: 0, b: 0, a: 0, next: null };
  }),
  (ImageFilter.filter.blur.rgba = function (t, e) {
    var i,
      n,
      o,
      a,
      r,
      s,
      l,
      c,
      h,
      m,
      p,
      u,
      d,
      y,
      b,
      _,
      g,
      f,
      v,
      x,
      S,
      w,
      C,
      A,
      B = t.data,
      M = t.width,
      I = t.height,
      T = e + e + 1,
      O = M - 1,
      P = I - 1,
      E = e + 1,
      k = (E * (E + 1)) / 2,
      L = ImageFilter.filter.blur.getStack(),
      V = L;
    for (o = 1; T > o; o++)
      if (((V = V.next = ImageFilter.filter.blur.getStack()), o == E))
        var F = V;
    V.next = L;
    var j = null,
      U = null;
    l = s = 0;
    var D = ImageFilter.filter.blur.mulTable[e],
      R = ImageFilter.filter.blur.shgTable[e];
    for (n = 0; I > n; n++) {
      for (
        _ = g = f = v = c = h = m = p = 0,
          u = E * (x = B[s]),
          d = E * (S = B[s + 1]),
          y = E * (w = B[s + 2]),
          b = E * (C = B[s + 3]),
          c += k * x,
          h += k * S,
          m += k * w,
          p += k * C,
          V = L,
          o = 0;
        E > o;
        o++
      )
        (V.r = x), (V.g = S), (V.b = w), (V.a = C), (V = V.next);
      for (o = 1; E > o; o++)
        (a = s + ((o > O ? O : o) << 2)),
          (c += (V.r = x = B[a]) * (A = E - o)),
          (h += (V.g = S = B[a + 1]) * A),
          (m += (V.b = w = B[a + 2]) * A),
          (p += (V.a = C = B[a + 3]) * A),
          (_ += x),
          (g += S),
          (f += w),
          (v += C),
          (V = V.next);
      for (j = L, U = F, i = 0; M > i; i++)
        (B[s + 3] = C = (p * D) >> R),
          0 != C
            ? ((C = 255 / C),
              (B[s] = ((c * D) >> R) * C),
              (B[s + 1] = ((h * D) >> R) * C),
              (B[s + 2] = ((m * D) >> R) * C))
            : (B[s] = B[s + 1] = B[s + 2] = 0),
          (c -= u),
          (h -= d),
          (m -= y),
          (p -= b),
          (u -= j.r),
          (d -= j.g),
          (y -= j.b),
          (b -= j.a),
          (a = (l + ((a = i + e + 1) < O ? a : O)) << 2),
          (_ += j.r = B[a]),
          (g += j.g = B[a + 1]),
          (f += j.b = B[a + 2]),
          (v += j.a = B[a + 3]),
          (c += _),
          (h += g),
          (m += f),
          (p += v),
          (j = j.next),
          (u += x = U.r),
          (d += S = U.g),
          (y += w = U.b),
          (b += C = U.a),
          (_ -= x),
          (g -= S),
          (f -= w),
          (v -= C),
          (U = U.next),
          (s += 4);
      l += M;
    }
    for (i = 0; M > i; i++) {
      for (
        g = f = v = _ = h = m = p = c = 0,
          s = i << 2,
          u = E * (x = B[s]),
          d = E * (S = B[s + 1]),
          y = E * (w = B[s + 2]),
          b = E * (C = B[s + 3]),
          c += k * x,
          h += k * S,
          m += k * w,
          p += k * C,
          V = L,
          o = 0;
        E > o;
        o++
      )
        (V.r = x), (V.g = S), (V.b = w), (V.a = C), (V = V.next);
      for (r = M, o = 1; e >= o; o++)
        (s = (r + i) << 2),
          (c += (V.r = x = B[s]) * (A = E - o)),
          (h += (V.g = S = B[s + 1]) * A),
          (m += (V.b = w = B[s + 2]) * A),
          (p += (V.a = C = B[s + 3]) * A),
          (_ += x),
          (g += S),
          (f += w),
          (v += C),
          (V = V.next),
          P > o && (r += M);
      for (s = i, j = L, U = F, n = 0; I > n; n++)
        (a = s << 2),
          (B[a + 3] = C = (p * D) >> R),
          C > 0
            ? ((C = 255 / C),
              (B[a] = ((c * D) >> R) * C),
              (B[a + 1] = ((h * D) >> R) * C),
              (B[a + 2] = ((m * D) >> R) * C))
            : (B[a] = B[a + 1] = B[a + 2] = 0),
          (c -= u),
          (h -= d),
          (m -= y),
          (p -= b),
          (u -= j.r),
          (d -= j.g),
          (y -= j.b),
          (b -= j.a),
          (a = (i + ((a = n + E) < P ? a : P) * M) << 2),
          (c += _ += j.r = B[a]),
          (h += g += j.g = B[a + 1]),
          (m += f += j.b = B[a + 2]),
          (p += v += j.a = B[a + 3]),
          (j = j.next),
          (u += x = U.r),
          (d += S = U.g),
          (y += w = U.b),
          (b += C = U.a),
          (_ -= x),
          (g -= S),
          (f -= w),
          (v -= C),
          (U = U.next),
          (s += M);
    }
    return t;
  }),
  (ImageFilter.filter.blur.rgb = function (t, e) {
    var i,
      n,
      o,
      a,
      r,
      s,
      l,
      c,
      h,
      m,
      p,
      u,
      d,
      y,
      b,
      _,
      g,
      f,
      v,
      x,
      S = t.data,
      w = t.width,
      C = t.height,
      A = e + e + 1,
      B = w - 1,
      M = C - 1,
      I = e + 1,
      T = (I * (I + 1)) / 2,
      O = ImageFilter.filter.blur.getStack(),
      P = O;
    for (o = 1; A > o; o++)
      if (((P = P.next = ImageFilter.filter.blur.getStack()), o == I))
        var E = P;
    P.next = O;
    var k = null,
      L = null;
    l = s = 0;
    var V = ImageFilter.filter.blur.mulTable[e],
      F = ImageFilter.filter.blur.shgTable[e];
    for (n = 0; C > n; n++) {
      for (
        y = b = _ = c = h = m = 0,
          p = I * (g = S[s]),
          u = I * (f = S[s + 1]),
          d = I * (v = S[s + 2]),
          c += T * g,
          h += T * f,
          m += T * v,
          P = O,
          o = 0;
        I > o;
        o++
      )
        (P.r = g), (P.g = f), (P.b = v), (P = P.next);
      for (o = 1; I > o; o++)
        (a = s + ((o > B ? B : o) << 2)),
          (c += (P.r = g = S[a]) * (x = I - o)),
          (h += (P.g = f = S[a + 1]) * x),
          (m += (P.b = v = S[a + 2]) * x),
          (y += g),
          (b += f),
          (_ += v),
          (P = P.next);
      for (k = O, L = E, i = 0; w > i; i++)
        (S[s] = (c * V) >> F),
          (S[s + 1] = (h * V) >> F),
          (S[s + 2] = (m * V) >> F),
          (c -= p),
          (h -= u),
          (m -= d),
          (p -= k.r),
          (u -= k.g),
          (d -= k.b),
          (a = (l + ((a = i + e + 1) < B ? a : B)) << 2),
          (y += k.r = S[a]),
          (b += k.g = S[a + 1]),
          (_ += k.b = S[a + 2]),
          (c += y),
          (h += b),
          (m += _),
          (k = k.next),
          (p += g = L.r),
          (u += f = L.g),
          (d += v = L.b),
          (y -= g),
          (b -= f),
          (_ -= v),
          (L = L.next),
          (s += 4);
      l += w;
    }
    for (i = 0; w > i; i++) {
      for (
        b = _ = y = h = m = c = 0,
          s = i << 2,
          p = I * (g = S[s]),
          u = I * (f = S[s + 1]),
          d = I * (v = S[s + 2]),
          c += T * g,
          h += T * f,
          m += T * v,
          P = O,
          o = 0;
        I > o;
        o++
      )
        (P.r = g), (P.g = f), (P.b = v), (P = P.next);
      for (r = w, o = 1; e >= o; o++)
        (s = (r + i) << 2),
          (c += (P.r = g = S[s]) * (x = I - o)),
          (h += (P.g = f = S[s + 1]) * x),
          (m += (P.b = v = S[s + 2]) * x),
          (y += g),
          (b += f),
          (_ += v),
          (P = P.next),
          M > o && (r += w);
      for (s = i, k = O, L = E, n = 0; C > n; n++)
        (a = s << 2),
          (S[a] = (c * V) >> F),
          (S[a + 1] = (h * V) >> F),
          (S[a + 2] = (m * V) >> F),
          (c -= p),
          (h -= u),
          (m -= d),
          (p -= k.r),
          (u -= k.g),
          (d -= k.b),
          (a = (i + ((a = n + I) < M ? a : M) * w) << 2),
          (c += y += k.r = S[a]),
          (h += b += k.g = S[a + 1]),
          (m += _ += k.b = S[a + 2]),
          (k = k.next),
          (p += g = L.r),
          (u += f = L.g),
          (d += v = L.b),
          (y -= g),
          (b -= f),
          (_ -= v),
          (L = L.next),
          (s += w);
    }
    return t;
  }),
  Utils.extend(Sprite, DisplayObject),
  (Sprite.prototype.animated = !0),
  (Sprite.prototype.animDirection = 1),
  (Sprite.prototype.currentFrame = 0),
  (Sprite.prototype.totalFrames = 1),
  (Sprite.prototype.currentLayer = 0),
  (Sprite.prototype.totalLayers = 1),
  (Sprite.prototype.bitmap = null),
  (Sprite.prototype.mask = null),
  (Sprite.prototype.isMask = !1),
  (Sprite.prototype.maskInvert = !1),
  (Sprite.prototype.animStep = 0),
  (Sprite.prototype.animDelay = 1),
  (Sprite.prototype.changeFrameDelay = 1e3 / 24),
  (Sprite.prototype.changeFrameTime = 0),
  (Sprite.prototype.onchangeframe = null),
  (Sprite.prototype.onanimend = null),
  (Sprite.prototype.cacheBitmap = !1),
  (Sprite.prototype.transformFilter = null),
  (Sprite.create = function (t, e) {
    if ("string" == typeof t) {
      if (((e = e || window.library), !e))
        throw new Error(
          "Could not create sprite from asset '%s'. Library not found.",
          t
        );
      t = e.getAsset(t);
    }
    return new Sprite(
      t.bitmap,
      t.width || 1,
      t.height || 1,
      t.frames || 1,
      t.layers || 1
    );
  }),
  (Sprite.prototype.play = function (t) {
    (this.animated = !0),
      "undefined" != typeof t && (this.animDirection = t ? -1 : 1);
  }),
  (Sprite.prototype.stop = function () {
    this.animated = !1;
  }),
  (Sprite.prototype.gotoAndStop = function (t) {
    (this.currentFrame = t), this.stop();
  }),
  (Sprite.prototype.gotoAndPlay = function (t, e) {
    (this.currentFrame = t), this.play(e);
  }),
  (Sprite.prototype.nextFrame = function (t) {
    this.hasEventListener("enterframe") &&
      this.dispatchEvent("enterframe", { target: this, delta: t });
    var e = 1;
    if (Sprite.CHANGE_FRAME_TYPE == Sprite.CHANGE_FRAME_BY_TIME) {
      if (
        ((this.changeFrameTime += t),
        !(this.changeFrameTime >= this.changeFrameDelay * this.animDelay))
      )
        return;
      (e = Math.floor(
        this.changeFrameTime / (this.changeFrameDelay * this.animDelay)
      )),
        (this.changeFrameTime -=
          Math.abs(e) * this.changeFrameDelay * this.animDelay);
    } else this.animStep++;
    if (
      this.animStep >= this.animDelay ||
      Sprite.CHANGE_FRAME_TYPE == Sprite.CHANGE_FRAME_BY_TIME
    ) {
      for (var i = 0; e > i; i++)
        this.animated && (this.currentFrame += this.animDirection),
          this.animDirection > 0 &&
            this.currentFrame >= this.totalFrames &&
            ((this.currentFrame = 0),
            this.hasEventListener("animend") &&
              this.dispatchEvent("animend", { target: this, delta: t })),
          this.animDirection < 0 &&
            this.currentFrame < 0 &&
            ((this.currentFrame = this.totalFrames - 1),
            this.hasEventListener("animend") &&
              this.dispatchEvent("animend", { target: this, delta: t })),
          this.hasEventListener("changeframe") &&
            this.dispatchEvent("changeframe", { target: this, delta: t });
      this.animStep = 0;
    }
  }),
  (Sprite.prototype.setMask = function (t) {
    (this.mask = t), (this.mask.isMask = !0), (this.mask.stage = this.stage);
  }),
  (Sprite.prototype.renderBack = function (t, e, i, n) {
    if (e) {
      var o = 0,
        a = 0;
      this.fillPattern &&
        this.fillPattern.offset &&
        ((o = this.fillPattern.offset.x * Utils.globalScale),
        (a = this.fillPattern.offset.y * Utils.globalScale));
      var r = t.getContext("2d");
      r.save(),
        r.translate(-(i / 2) + o, -(n / 2) + a),
        (r.fillStyle = e),
        (r.strokeStyle = e),
        r.fillRect(-o, -a, i, n),
        r.restore();
    }
  }),
  (Sprite.prototype.renderBitmap = function (t, e, i, n) {
    if (this.bitmap) {
      var o = this.bitmap.width,
        a = this.bitmap.height,
        r = this.currentLayer * e + this.offset.left * Utils.globalScale,
        s = this.currentFrame * i + this.offset.top * Utils.globalScale;
      if ((0 > r && (r = 0), 0 > s && (s = 0), o > r && a > s)) {
        var l = e,
          c = i;
        if (
          (r + l > o && (l = o - r),
          s + c > a && (c = a - s),
          Sprite.FLOOR_VALUES_ON_RENDER &&
            ((r = ~~r), (s = ~~s), (l = ~~l), (c = ~~c), (e = ~~e), (i = ~~i)),
          l > 0 &&
            c > 0 &&
            e > 0 &&
            i > 0 &&
            (this.transformFilter
              ? this.transformFilter.filter(
                  t,
                  this.cacheBitmap
                    ? BitmapsCache.cache(this.bitmap)
                    : this.bitmap,
                  r,
                  s,
                  l,
                  c,
                  -e / 2,
                  -i / 2,
                  e,
                  i
                )
              : t
                  .getContext("2d")
                  .drawImage(
                    this.cacheBitmap
                      ? BitmapsCache.cache(this.bitmap)
                      : this.bitmap,
                    r,
                    s,
                    l,
                    c,
                    -e / 2,
                    -i / 2,
                    e,
                    i
                  )),
          n)
        )
          return { x: r, y: s, width: l, height: c };
      }
    }
    return n ? { x: 0, y: 0, width: e, height: i } : void 0;
  }),
  (Sprite.prototype.render = function (t, e, i, n) {
    if (!this.isMask || n) {
      i || (i = 0);
      var o = !!this["static"] == !!e;
      if ((o && this.nextFrame(i), this.stage && !this.destroy)) {
        if (
          (this.prepareCanvas(t),
          o &&
            this.visible &&
            0 != this.opacity &&
            (!this.hasEventListener("prerender") ||
              this.dispatchEvent("prerender", {
                target: this,
                canvas: t,
                delta: i,
              }) !== !1))
        ) {
          this.moveCanvasAnchor(t);
          var a = this.width * Utils.globalScale,
            r = this.height * Utils.globalScale,
            s = this.getFillStyle(t);
          if (
            (this.prepareCanvasShadow(t),
            this.stage.ceilSizes && ((a = Math.ceil(a)), (r = Math.ceil(r))),
            this.mask)
          ) {
            this.stage.buffer.width = this.stage.buffer.width;
            var l = this.stage.buffer.getContext("2d");
            l.save(),
              l.translate(a / 2, r / 2),
              this.renderBack(this.stage.buffer, s, a, r);
            var c = this.renderBitmap(this.stage.buffer, a, r, !0);
            (l.globalCompositeOperation = this.maskInvert
              ? "destination-out"
              : "destination-in"),
              this.mask.render
                ? this.mask.render(this.stage.buffer, e, i, !0)
                : l.drawImage(
                    this.mask,
                    this.mask.x ? this.mask.x : 0,
                    this.mask.y ? this.mask.y : 0
                  ),
              Sprite.FLOOR_VALUES_ON_RENDER
                ? t
                    .getContext("2d")
                    .drawImage(
                      this.stage.buffer,
                      0,
                      0,
                      c.width,
                      c.height,
                      -Math.floor(a / 2),
                      -Math.floor(r / 2),
                      ~~a,
                      ~~r
                    )
                : t
                    .getContext("2d")
                    .drawImage(
                      this.stage.buffer,
                      0,
                      0,
                      c.width,
                      c.height,
                      -a / 2,
                      -r / 2,
                      a,
                      r
                    ),
              l.restore();
          } else this.renderBack(t, s, a, r), this.renderBitmap(t, a, r);
          this.stage.allowDebugDrawing &&
            this.allowDebugDrawing &&
            (this.stage.allowStaticDebugDrawing || !this["static"]) &&
            this.debugDraw(),
            this.hasEventListener("render") &&
              this.dispatchEvent("render", {
                target: this,
                canvas: t,
                delta: i,
              }),
            this.restoreCanvasShadow(t),
            this.moveCanvasAnchor(t, !0);
        }
        Utils.callSuperMethod(Sprite, this, "render", t, e, i),
          this.restoreCanvas(t);
      }
    }
  }),
  (Sprite.prototype.resetView = function () {
    (this.bitmap = null),
      (this.fillColor = null),
      (this.fillLinearGradient = null),
      (this.fillRadialGradient = null),
      (this.fillPattern = null);
    for (var t = 0; t < this.objects.length; t++)
      this.objects[t].resetView && this.objects[t].resetView();
  }),
  (Sprite.prototype.setTransformFilter = function (t) {
    (t.sprite = this), (this.transformFilter = t);
  }),
  (Sprite.prototype.removeTransformFilter = function () {
    this.transformFilter = null;
  }),
  (Sprite.CHANGE_FRAME_BY_FRAME = 0),
  (Sprite.CHANGE_FRAME_BY_TIME = 1),
  (Sprite.CHANGE_FRAME_DELAY = 1e3 / 24),
  (Sprite.CHANGE_FRAME_TYPE = Sprite.CHANGE_FRAME_BY_FRAME),
  (Sprite.FLOOR_VALUES_ON_RENDER = !0),
  (Sprite.CACHE_BITMAPS = !1),
  (TransformFilter.prototype.animateTo = function (t, e, i, n, o) {
    if (this.sprite && this.sprite.stage) {
      e = ~~e;
      var a = null;
      return (
        0 >= e
          ? (this.val = t)
          : this.val != t &&
            ((a = this.sprite.stage.createTween(
              this,
              "val",
              this.val,
              t,
              e,
              i
            )),
            a && ((a.onfinish = n), (a.onchange = o), a.play())),
        !a && n && n({ target: new Tween(this, "val", t, t, e, i) }),
        this
      );
    }
  }),
  (TransformFilter.prototype.animateBy = function (t, e, i, n, o) {
    if (this.sprite && this.sprite.stage) {
      e = ~~e;
      var a = null;
      return (
        0 >= e
          ? (this.val += t)
          : 0 != t &&
            ((a = this.sprite.stage.createTween(
              this,
              "val",
              this.val,
              this.val + t,
              e,
              i
            )),
            a && ((a.onfinish = n), (a.onchange = o), a.play())),
        !a &&
          n &&
          n({ target: new Tween(this, "val", this.val, this.val, e, i) }),
        this
      );
    }
  }),
  (TransformFilter.noizeX = function (t, e) {
    Utils.callSuperConstructor(TransformFilter.noizeX, this, this.apply),
      (this.val = t || 1),
      (this.step = e || 1);
  }),
  Utils.extend(TransformFilter.noizeX, TransformFilter),
  (TransformFilter.noizeX.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    for (var h = 0, m = c / a, p = 0; a > p; p += this.step) {
      var u = this.val * (h % 2 == 0 ? 1 : -1) * Utils.globalScale,
        d = Math.min(this.step, a - (n + p));
      t
        .getContext("2d")
        .drawImage(e, i, n + p, o, d, r + u, s + p * m, l, d * m),
        h++;
    }
  }),
  (TransformFilter.noizeY = function (t, e) {
    Utils.callSuperConstructor(TransformFilter.noizeY, this, this.apply),
      (this.val = t || 1),
      (this.step = e || 1);
  }),
  Utils.extend(TransformFilter.noizeY, TransformFilter),
  (TransformFilter.noizeY.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    for (var h = 0, m = l / o, p = 0; o > p; p += this.step) {
      var u = this.val * (h % 2 == 0 ? 1 : -1) * Utils.globalScale,
        d = Math.min(this.step, o - (i + p));
      t
        .getContext("2d")
        .drawImage(e, i + p, n, d, a, r + p * m, s + u, d * m, c),
        h++;
    }
  }),
  (TransformFilter.waveX = function (t, e, i) {
    Utils.callSuperConstructor(TransformFilter.waveX, this, this.apply),
      (this.val = t || 1),
      (this.strength = e || 1),
      (this.step = i || 1);
  }),
  Utils.extend(TransformFilter.waveX, TransformFilter),
  (TransformFilter.waveX.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    for (var h = 0, m = c / a, p = 0; a > p; p += this.step) {
      var u = Math.sin(this.val + p / this.strength) * Utils.globalScale,
        d = Math.min(this.step, a - (n + p));
      t
        .getContext("2d")
        .drawImage(e, i, n + p, o, d, r + u, s + p * m, l, d * m),
        h++;
    }
  }),
  (TransformFilter.waveY = function (t, e, i) {
    Utils.callSuperConstructor(TransformFilter.waveY, this, this.apply),
      (this.val = t || 1),
      (this.strength = e || 1),
      (this.step = i || 1);
  }),
  Utils.extend(TransformFilter.waveY, TransformFilter),
  (TransformFilter.waveY.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    for (var h = 0, m = l / o, p = 0; o > p; p += this.step) {
      var u = Math.sin(this.val + p / this.strength) * Utils.globalScale,
        d = Math.min(this.step, o - (i + p));
      t
        .getContext("2d")
        .drawImage(e, i + p, n, d, a, r + p * m, s + u, d * m, c),
        h++;
    }
  }),
  (TransformFilter.scaleTop = function (t, e) {
    Utils.callSuperConstructor(TransformFilter.scaleTop, this, this.apply),
      (this.val = t || 1),
      (this.step = e || 1);
  }),
  Utils.extend(TransformFilter.scaleTop, TransformFilter),
  (TransformFilter.scaleTop.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    for (var h = c / a, m = (1 - this.val) / a, p = 0; a > p; p += this.step) {
      var u = Math.min(this.step, a - (n + p)),
        d = l * (this.val + m * (p + u));
      t.getContext("2d").drawImage(
        e,
        i,
        n + p,
        o,
        u,
        r + (l - d) / 2,
        s + p * h,
        d,
        u * h
      );
    }
  }),
  (TransformFilter.scaleBottom = function (t, e) {
    Utils.callSuperConstructor(TransformFilter.scaleBottom, this, this.apply),
      (this.val = t || 1),
      (this.step = e || 1);
  }),
  Utils.extend(TransformFilter.scaleBottom, TransformFilter),
  (TransformFilter.scaleBottom.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    for (var h = c / a, m = (this.val - 1) / a, p = 0; a > p; p += this.step) {
      var u = Math.min(this.step, a - (n + p)),
        d = l * (1 + m * (p + u));
      t.getContext("2d").drawImage(
        e,
        i,
        n + p,
        o,
        u,
        r + (l - d) / 2,
        s + p * h,
        d,
        u * h
      );
    }
  }),
  (TransformFilter.scaleLeft = function (t, e) {
    Utils.callSuperConstructor(TransformFilter.scaleLeft, this, this.apply),
      (this.val = t || 1),
      (this.step = e || 1);
  }),
  Utils.extend(TransformFilter.scaleLeft, TransformFilter),
  (TransformFilter.scaleLeft.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    for (var h = l / o, m = (1 - this.val) / o, p = 0; o > p; p += this.step) {
      var u = Math.min(this.step, o - (i + p)),
        d = c * (this.val + m * (p + u));
      t.getContext("2d").drawImage(
        e,
        i + p,
        n,
        u,
        a,
        r + p * h,
        s + (c - d) / 2,
        u * h,
        d
      );
    }
  }),
  (TransformFilter.scaleRight = function (t, e) {
    Utils.callSuperConstructor(TransformFilter.scaleRight, this, this.apply),
      (this.val = t || 1),
      (this.step = e || 1);
  }),
  Utils.extend(TransformFilter.scaleRight, TransformFilter),
  (TransformFilter.scaleRight.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    for (var h = l / o, m = (this.val - 1) / o, p = 0; o > p; p += this.step) {
      var u = Math.min(this.step, o - (i + p)),
        d = c * (1 + m * (p + u));
      t.getContext("2d").drawImage(
        e,
        i + p,
        n,
        u,
        a,
        r + p * h,
        s + (c - d) / 2,
        u * h,
        d
      );
    }
  }),
  (TransformFilter.trail = function (t, e, i, n, o, a, r) {
    Utils.callSuperConstructor(TransformFilter.trail, this, this.apply),
      (this.val = t || 0),
      (this.count = e || 3),
      (this.distance = i || 20),
      (this.startOpacity = "undefined" == typeof n ? 0.5 : n),
      (this.endOpacity = "undefined" == typeof o ? 0.1 : o),
      (this.startScale = "undefined" == typeof a ? 1 : a),
      (this.endScale = "undefined" == typeof r ? 1 : r);
  }),
  Utils.extend(TransformFilter.trail, TransformFilter),
  (TransformFilter.trail.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    var h = t.getContext("2d");
    h.save();
    var m = (this.distance / this.count) * Utils.globalScale,
      p = h.globalAlpha,
      u = this.startOpacity * p,
      d = this.endOpacity * p,
      y = (u - d) / this.count,
      b = 1 + (this.startScale - this.endScale) / this.count;
    h.scale(this.endScale, this.endScale);
    for (var _ = this.count; _ > 0; _--) {
      {
        var g = r + l / 2 + Math.cos(this.val) * _ * m,
          f = s + c / 2 + Math.sin(this.val) * _ * m;
        this.startScale + b * _;
      }
      (h.globalAlpha = d + (u - _ * y)),
        h.scale(b, b),
        h.drawImage(e, i, n, o, a, g - l / 2, f - c / 2, l, c);
    }
    h.restore(), h.drawImage(e, i, n, o, a, r, s, l, c);
  }),
  (TransformFilter.composite = function (t) {
    Utils.callSuperConstructor(TransformFilter.composite, this, this.apply),
      (this.val = t || "source-over");
  }),
  Utils.extend(TransformFilter.composite, TransformFilter),
  (TransformFilter.composite.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    var h = t.getContext("2d"),
      m = h.globalCompositeOperation;
    (h.globalCompositeOperation = this.val),
      h.drawImage(e, i, n, o, a, r, s, l, c),
      (h.globalCompositeOperation = m);
  }),
  (TransformFilter.lens = function (t, e, i, n, o) {
    Utils.callSuperConstructor(TransformFilter.lens, this, this.apply),
      (this.val = t || 2),
      (this.x = e || 0),
      (this.y = i || 0),
      (this.radius = n || 30),
      (this.opacity = o || 1);
  }),
  Utils.extend(TransformFilter.lens, TransformFilter),
  (TransformFilter.lens.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    var h = t.getContext("2d");
    h.drawImage(e, i, n, o, a, r, s, l, c),
      h.save(),
      h.beginPath(),
      h.arc(
        this.x * Utils.globalScale,
        this.y * Utils.globalScale,
        this.radius * Utils.globalScale,
        0,
        2 * Math.PI
      ),
      h.closePath(),
      h.clip(),
      (h.globalAlpha = this.opacity),
      h.drawImage(
        e,
        i,
        n,
        o,
        a,
        r -
          (this.x * this.val - this.x) * Utils.globalScale -
          (l * this.val - l) / 2,
        s -
          (this.y * this.val - this.y) * Utils.globalScale -
          (c * this.val - c) / 2,
        l * this.val,
        c * this.val
      ),
      h.restore();
  }),
  (TransformFilter.moveTop = function (t, e) {
    Utils.callSuperConstructor(TransformFilter.moveTop, this, this.apply),
      (this.val = t || 10),
      (this.step = e || 1);
  }),
  Utils.extend(TransformFilter.moveTop, TransformFilter),
  (TransformFilter.moveTop.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    for (
      var h = c / a,
        m = (this.val * Utils.globalScale) / (a / this.step),
        p = 0;
      a > p;
      p += this.step
    ) {
      var u = Math.min(this.step, a - (n + p)),
        d = (a - p) * m;
      t.getContext("2d").drawImage(
        e,
        i,
        n + p,
        o,
        u,
        r + d,
        s + p * h,
        l,
        u * h
      );
    }
  }),
  (TransformFilter.moveBottom = function (t, e) {
    Utils.callSuperConstructor(TransformFilter.moveBottom, this, this.apply),
      (this.val = t || 10),
      (this.step = e || 1);
  }),
  Utils.extend(TransformFilter.moveBottom, TransformFilter),
  (TransformFilter.moveBottom.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    for (
      var h = c / a,
        m = (this.val * Utils.globalScale) / (a / this.step),
        p = 0;
      a > p;
      p += this.step
    ) {
      var u = Math.min(this.step, a - (n + p)),
        d = p * m;
      t.getContext("2d").drawImage(
        e,
        i,
        n + p,
        o,
        u,
        r + d,
        s + p * h,
        l,
        u * h
      );
    }
  }),
  (TransformFilter.moveLeft = function (t, e) {
    Utils.callSuperConstructor(TransformFilter.moveLeft, this, this.apply),
      (this.val = t || 1),
      (this.step = e || 1);
  }),
  Utils.extend(TransformFilter.moveLeft, TransformFilter),
  (TransformFilter.moveLeft.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    for (
      var h = l / o,
        m = (this.val * Utils.globalScale) / (o / this.step),
        p = 0;
      o > p;
      p += this.step
    ) {
      var u = Math.min(this.step, o - (i + p)),
        d = (o - p) * m;
      t.getContext("2d").drawImage(
        e,
        i + p,
        n,
        u,
        a,
        r + p * h,
        s + d,
        u * h,
        c
      );
    }
  }),
  (TransformFilter.moveRight = function (t, e) {
    Utils.callSuperConstructor(TransformFilter.moveRight, this, this.apply),
      (this.val = t || 1),
      (this.step = e || 1);
  }),
  Utils.extend(TransformFilter.moveRight, TransformFilter),
  (TransformFilter.moveRight.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    for (
      var h = l / o,
        m = (this.val * Utils.globalScale) / (o / this.step),
        p = 0;
      o > p;
      p += this.step
    ) {
      var u = Math.min(this.step, o - (i + p)),
        d = p * m;
      t.getContext("2d").drawImage(
        e,
        i + p,
        n,
        u,
        a,
        r + p * h,
        s + d,
        u * h,
        c
      );
    }
  }),
  (TransformFilter.dissolutionY = function (t, e, i) {
    Utils.callSuperConstructor(TransformFilter.dissolutionY, this, this.apply),
      (this.val = "undefined" == typeof t ? 1 : t),
      (this.step = "undefined" == typeof e ? 2 : e),
      (this.revert = i || !1);
  }),
  Utils.extend(TransformFilter.dissolutionY, TransformFilter),
  (TransformFilter.dissolutionY.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    if (!(this.val >= this.step)) {
      if (this.val <= 0)
        return void t.getContext("2d").drawImage(e, i, n, o, a, r, s, l, c);
      for (var h = l / o, m = -1, p = 0; a > p; p++)
        m++,
          m > this.step * Utils.globalScale && (m = 0),
          this.revert == m > (this.step - this.val) * Utils.globalScale &&
            t
              .getContext("2d")
              .drawImage(e, i, n + p, o, 1, r, s + p * h, l, 1 * h);
    }
  }),
  (TransformFilter.dissolutionX = function (t, e, i) {
    Utils.callSuperConstructor(TransformFilter.dissolutionX, this, this.apply),
      (this.val = "undefined" == typeof t ? 1 : t),
      (this.step = "undefined" == typeof e ? 2 : e),
      (this.revert = i || !1);
  }),
  Utils.extend(TransformFilter.dissolutionX, TransformFilter),
  (TransformFilter.dissolutionX.prototype.apply = function (
    t,
    e,
    i,
    n,
    o,
    a,
    r,
    s,
    l,
    c
  ) {
    if (!(this.val >= this.step)) {
      if (this.val <= 0)
        return void t.getContext("2d").drawImage(e, i, n, o, a, r, s, l, c);
      for (var h = c / a, m = -1, p = 0; o > p; p++)
        m++,
          m > this.step * Utils.globalScale && (m = 0),
          this.revert == m > (this.step - this.val) * Utils.globalScale &&
            t
              .getContext("2d")
              .drawImage(e, i + p, n, 1, a, r + p * h, s, 1 * h, c);
    }
  }),
  (TransformFilter.filters = [
    "noizeX",
    "noizeY",
    "waveX",
    "waveY",
    "scaleTop",
    "scaleBottom",
    "scaleLeft",
    "scaleRight",
    "trail",
    "composite",
    "lens",
    "moveTop",
    "moveBottom",
    "moveLeft",
    "moveRight",
    "dissolutionX",
    "dissolutionY",
  ]),
  Utils.extend(StageTimer, EventsProxy),
  (StageTimer.prototype.onend = null),
  (StageTimer.prototype.ontick = null),
  (StageTimer.prototype.update = function (delta) {
    if (this.destroy) return !0;
    if (this.paused) return !1;
    if (
      (StageTimer.TIMEOUT_TYPE == StageTimer.TIMEOUT_BY_FRAME
        ? this.timeout--
        : (this.timeout -= delta),
      this.timeout <= 0)
    ) {
      if (
        ("string" == typeof this.onend
          ? eval(this.onend)
          : this.hasEventListener("end") &&
            this.dispatchEvent("end", { target: this }),
        !this.repeat)
      )
        return !0;
      this.rewind();
    }
    return (
      this.hasEventListener("tick") &&
        this.dispatchEvent("tick", { target: this, delta: delta }),
      !1
    );
  }),
  (StageTimer.prototype.rewind = function () {
    this.timeout = this.initialTimeout;
  }),
  (StageTimer.prototype.resume = function () {
    this.paused = !1;
  }),
  (StageTimer.prototype.pause = function () {
    this.paused = !0;
  }),
  (StageTimer.TIMEOUT_BY_FRAME = 0),
  (StageTimer.TIMEOUT_BY_TIME = 1),
  (StageTimer.TIMEOUT_TYPE = StageTimer.TIMEOUT_BY_FRAME),
  Utils.extend(Stage, DisplayObjectContainer),
  (Stage.prototype.refreshBackground = function () {
    this.needToRebuildBack = !0;
  }),
  (Stage.prototype.setBackgroundCanvas = function (t) {
    t &&
      (this.backgroundCanvas =
        "string" == typeof t ? document.getElementById(t) : t);
  }),
  (Stage.prototype.destroy = function () {
    clearTimeout(this.tmMain),
      clearTimeout(this.tmFPS),
      this.stop(),
      this.clear(),
      this.clearScreen(this.canvas),
      this.backgroundCanvas && this.clearScreen(this.backgroundCanvas),
      this.removeInputListeners(this.stage);
  }),
  (Stage.prototype.clearScreen = function (t) {
    this.clearLock ||
      t
        .getContext("2d")
        .clearRect(0, 0, Math.floor(t.width), Math.floor(t.height));
  }),
  (Stage.prototype.addChild = function (t) {
    return (t.stage = this), Utils.callSuperMethod(Stage, this, "addChild", t);
  }),
  (Stage.prototype.setZIndex = function (t, e) {
    this.setChildZIndex(t, e);
  }),
  (Stage.prototype.finalizeMouseCoords = function (t, e) {
    if (!t) return e;
    var i = this.prepareMouseCoord(e.x),
      n = this.prepareMouseCoord(e.y);
    t.getIgnoreViewport() || ((i += this.viewport.x), (n += this.viewport.y));
    var o = t.getAbsolutePosition();
    return (i -= o.x), (n -= o.y), { x: i, y: n };
  }),
  (Stage.prototype.prepareMouseCoord = function (t) {
    return t / Utils.globalScale / Utils.globalPixelScale;
  }),
  (Stage.prototype.processMouseEvent = function (t, e, i) {
    for (
      var n,
        o,
        a = Utils.getMouseCoord(t, this.inputController),
        r = this.getObjectsStackByCoord(
          this.prepareMouseCoord(a.x),
          this.prepareMouseCoord(a.y),
          i,
          !1
        ),
        s = 0;
      s < r.length;
      s++
    )
      if (
        ((o = this.finalizeMouseCoords(r[s], a)),
        r[s].hasEventListener(e) &&
          (n = r[s].dispatchEvent(e, { target: r[s], x: o.x, y: o.y })),
        n === !1)
      )
        return;
    this.hasEventListener(e) &&
      this.dispatchEvent(e, {
        target: this,
        x: Math.floor(this.prepareMouseCoord(a.x)),
        y: Math.floor(this.prepareMouseCoord(a.y)),
      });
  }),
  (Stage.prototype.checkClick = function (t) {
    this.processMouseEvent(t, "click", this.pixelClickEvent);
  }),
  (Stage.prototype.checkContextMenu = function (t) {
    this.processMouseEvent(t, "contextmenu", this.pixelClickEvent);
  }),
  (Stage.prototype.checkMouseMove = function (t) {
    var e = Utils.getMouseCoord(t, this.inputController);
    this.doDrag(this.prepareMouseCoord(e.x), this.prepareMouseCoord(e.y));
    var i,
      n,
      o,
      a = this.getObjectsStackByCoord(
        this.prepareMouseCoord(e.x),
        this.prepareMouseCoord(e.y),
        this.pixelMouseMoveEvent
      ),
      r = [];
    if (a.length > 0) {
      for (
        i = 0;
        i < a.length &&
        (r.push(a[i]),
        (o = this.finalizeMouseCoords(a[i], e)),
        a[i].hasEventListener("mousemove") &&
          (n = a[i].dispatchEvent("mousemove", {
            target: a[i],
            x: o.x,
            y: o.y,
          })),
        n !== !1);
        i++
      );
      for (
        n !== !1 &&
          this.hasEventListener("mousemove") &&
          this.dispatchEvent("mousemove", {
            target: this,
            x: Math.floor(this.prepareMouseCoord(e.x)),
            y: Math.floor(this.prepareMouseCoord(e.y)),
          }),
          n = !0,
          i = 0;
        i < r.length;
        i++
      )
        if (
          ((o = this.finalizeMouseCoords(r[i], e)),
          !r[i].mouseOn &&
            r[i].hasEventListener("mouseover") &&
            (n = r[i].dispatchEvent("mouseover", {
              target: r[i],
              x: o.x,
              y: o.y,
            })),
          (r[i].mouseOn = !0),
          n === !1)
        ) {
          r = r.slice(0, i + 1);
          break;
        }
    } else
      this.hasEventListener("mousemove") &&
        this.dispatchEvent("mousemove", {
          target: this,
          x: Math.floor(this.prepareMouseCoord(e.x)),
          y: Math.floor(this.prepareMouseCoord(e.y)),
        });
    this.checkMouseOut(r, e);
  }),
  (Stage.prototype.checkMouseDown = function (t) {
    this.processMouseEvent(t, "mousedown", this.pixelMouseDownEvent);
  }),
  (Stage.prototype.checkMouseUp = function (t) {
    this.processMouseEvent(t, "mouseup", this.pixelMouseUpEvent);
  }),
  (Stage.prototype.clear = function () {
    (this.tweens = []),
      (this.timers = []),
      (this.eventsListeners = []),
      (this.objectsCounter = 0),
      Utils.callSuperMethod(Stage, this, "clear");
  }),
  (Stage.prototype.getCenter = function () {
    return { x: this.screenWidth / 2, y: this.screenHeight / 2 };
  }),
  (Stage.prototype.prepareCanvasToGraph = function (t) {
    var e = t.getContext("2d");
    e.save(), e.setTransform(1, 0, 0, 1, 0, 0), (e.globalAlpha = 1);
  }),
  (Stage.prototype.drawRectangle = function (t, e, i, n, o, a, r, s) {
    var l = this.canvas;
    this.prepareCanvasToGraph(l);
    var c = l.getContext("2d");
    (c.globalAlpha = "undefined" != typeof r ? r : 1),
      o || (o = "#000"),
      (c.fillStyle = o),
      (c.strokeStyle = o),
      s || ((t -= this.viewport.x), (e -= this.viewport.y)),
      (t *= Utils.globalScale),
      (e *= Utils.globalScale),
      (i *= Utils.globalScale),
      (n *= Utils.globalScale),
      a
        ? c.fillRect(t - i / 2, e - n / 2, i, n)
        : c.strokeRect(t - i / 2, e - n / 2, i, n),
      c.restore();
  }),
  (Stage.prototype.drawCircle = function (t, e, i, n, o, a, r) {
    this.drawArc(t, e, i, 0, 2 * Math.PI, !1, n, o, a, r);
  }),
  (Stage.prototype.drawArc = function (t, e, i, n, o, a, r, s, l, c) {
    var h = this.canvas;
    this.prepareCanvasToGraph(h);
    var m = h.getContext("2d");
    "undefined" == typeof s && (s = "#000"),
      (m.strokeStyle = s),
      "undefined" == typeof r && (r = 1),
      (m.lineWidth = r * Utils.globalScale),
      "undefined" == typeof l && (l = 1),
      (m.globalAlpha = l),
      c || ((t -= this.viewport.x), (e -= this.viewport.y)),
      (t *= Utils.globalScale),
      (e *= Utils.globalScale),
      (i *= Utils.globalScale),
      m.beginPath(),
      m.arc(t, e, i, n, o, a),
      m.stroke(),
      m.restore();
  }),
  (Stage.prototype.drawPolygon = function (t, e, i, n, o) {
    if ("object" == typeof t && t instanceof Array && !(t.length < 2)) {
      for (var a = 0; a < t.length - 1; a++)
        this.drawLine(t[a].x, t[a].y, t[a + 1].x, t[a + 1].y, e, i, n, o);
      this.drawLine(t[a].x, t[a].y, t[0].x, t[0].y, e, i, n, o);
    }
  }),
  (Stage.prototype.drawLine = function (t, e, i, n, o, a, r, s) {
    var l = this.canvas;
    this.prepareCanvasToGraph(l);
    var c = l.getContext("2d");
    (c.strokeStyle = a ? a : "#000"),
      (c.lineWidth = o ? o * Utils.globalScale : Utils.globalScale),
      (c.globalAlpha = r ? r : 1),
      s ||
        ((t -= this.viewport.x),
        (e -= this.viewport.y),
        (i -= this.viewport.x),
        (n -= this.viewport.y)),
      (t *= Utils.globalScale),
      (e *= Utils.globalScale),
      (i *= Utils.globalScale),
      (n *= Utils.globalScale),
      c.beginPath(),
      c.moveTo(t, e),
      c.lineTo(i, n),
      c.stroke(),
      c.restore();
  }),
  (Stage.prototype.start = function () {
    this.started || ((this.started = !0), this.clearFPS(), this.tick());
  }),
  (Stage.prototype.forceRender = function () {
    this.started && this.tick();
  }),
  (Stage.prototype.stop = function () {
    this.started = !1;
  }),
  (Stage.prototype.clearFPS = function () {
    (this.lastFPS = this.fps),
      (this.fps = 0),
      this.started && (this.tmFPS = setTimeout(this.clearFPS, 1e3));
  }),
  (Stage.prototype.setTextStyle = function (t, e, i, n, o, a) {
    var r = a ? a : this.canvas,
      s = r.getContext("2d");
    (s.fillStyle = n), (s.strokeStyle = o);
    var l = "";
    i && (l += i + " "),
      e && (l += Math.floor(e * Utils.globalScale) + "px "),
      t && (l += t),
      (s.font = l);
  }),
  (Stage.prototype.drawText = function (t, e, i, n, o, a, r) {
    var s = r ? r : this.canvas,
      l = s.getContext("2d");
    (l.globalAlpha = "undefined" == typeof n ? 1 : n),
      o || ((e -= this.viewport.x), (i -= this.viewport.y)),
      (e *= Utils.globalScale),
      (i *= Utils.globalScale),
      a && (e -= this.getTextWidth(t) / 2),
      l.fillText(t, e, i);
  }),
  (Stage.prototype.strokeText = function (t, e, i, n, o, a, r) {
    var s = r ? r : this.canvas,
      l = s.getContext("2d");
    (l.globalAlpha = "undefined" == typeof n ? 1 : n),
      o || ((e -= this.viewport.x), (i -= this.viewport.y)),
      (e *= Utils.globalScale),
      (i *= Utils.globalScale),
      a && (e -= this.getTextWidth(t) / 2),
      l.strokeText(t, e, i);
  }),
  (Stage.prototype.getTextWidth = function (t, e) {
    var i = e ? e : this.canvas;
    return i.getContext("2d").measureText(t).width;
  }),
  (Stage.prototype.render = function (t, e, i, n) {
    if (t) {
      n || (n = 0);
      var o = t.getContext("2d");
      if ((o.setTransform(1, 0, 0, 1, 0, 0), !i)) {
        var a = this.getFillStyle(t);
        a
          ? ((o.fillStyle = a), o.fillRect(0, 0, t.width, t.height))
          : this.clearLock || this.clearScreen(t);
      }
      this.prepareCanvas(t),
        this.moveCanvasAnchor(t),
        this.prepareCanvasShadow(t),
        Utils.callSuperMethod(Stage, this, "render", t, e, n),
        this.restoreCanvasShadow(t),
        this.moveCanvasAnchor(t, !0),
        this.restoreCanvas(t);
    }
  }),
  (Stage.prototype.createTween = function (t, e, i, n, o, a) {
    var r = new Tween(t, e, i, n, o, a);
    return this.tweens.push(r), r;
  }),
  (Stage.prototype.removeTween = function (t) {
    var e = null;
    if (isNaN(t)) {
      for (var i = 0; i < this.tweens.length; i++)
        if (this.tweens[i] === t) {
          e = i;
          break;
        }
    } else e = t;
    return (
      isNaN(e) ||
        (this.tweens[e] && this.tweens[e].pause(), this.tweens.splice(e, 1)),
      e
    );
  }),
  (Stage.prototype.clearObjectTweens = function (t) {
    for (var e = 0; e < this.tweens.length; e++)
      this.tweens[e].obj === t && (this.tweens[e].destroy = !0);
  }),
  (Stage.prototype.updateTweens = function (t) {
    for (var e, i = 0; i < this.tweens.length; i++)
      (e = this.tweens[i]), e.destroy && ((i = this.removeTween(i)), i--);
    for (i = 0; i < this.tweens.length; i++)
      (e = this.tweens[i]),
        !e.newly && e.tick(t) && (e.destroy = !0),
        (e.newly = !1);
  }),
  (Stage.prototype.setTimeout = function (t, e) {
    var i = new StageTimer(t, e);
    return this.timers.push(i), i;
  }),
  (Stage.prototype.clearTimeout = function (t) {
    t && (t.destroy = !0);
  }),
  (Stage.prototype.setInterval = function (t, e) {
    var i = new StageTimer(t, e, !0);
    return this.timers.push(i), i;
  }),
  (Stage.prototype.clearInterval = function (t) {
    this.clearTimeout(t);
  }),
  (Stage.prototype.removeTimer = function (t) {
    this.timers = Utils.removeFromArray(this.timers, t);
  }),
  (Stage.prototype.updateTimers = function (t) {
    for (var e, i = 0; i < this.timers.length; i++)
      (e = this.timers[i]), e.destroy && (this.removeTimer(e), i--);
    for (i = 0; i < this.timers.length; i++)
      (e = this.timers[i]),
        !e.newly && e.update(t) && (e.destroy = !0),
        (e.newly = !1);
  }),
  (Stage.prototype.tick = function () {
    Stage.TIMER_MODE == Stage.TIMER_MODE_FRAME && clearTimeout(this.tmMain);
    var t;
    if (Utils.isWindowHidden) (this.lastTick = 0), (t = this.delay);
    else {
      var e = new Date().getTime(),
        i = Math.min(Stage.MIN_DELTA, e - this.lastTick);
      if (
        ((this.lastTick = e),
        this.hasEventListener("pretick") &&
          this.dispatchEvent("pretick", { target: this, delta: i }),
        !this.started)
      )
        return void (this.lastTick = 0);
      if ((this.updateTweens(i), !this.started))
        return void (this.lastTick = 0);
      if ((this.updateTimers(i), !this.started))
        return void (this.lastTick = 0);
      this.hasEventListener("prerender") &&
        this.dispatchEvent("prerender", { target: this, delta: i }),
        this.needToRebuildBack &&
          ((this.needToRebuildBack = !1),
          this.backgroundCanvas && this.render(this.backgroundCanvas, !0));
      var n = !1;
      if (
        (this.drawBackAlways && (this.render(this.canvas, !0, !1, i), (n = !0)),
        this.render(this.canvas, !1, n, i),
        this.showFPS)
      ) {
        var o = this.canvas.getContext("2d");
        o.save(),
          this.setTextStyle("sans-serif", 10, "bold", "#fff"),
          (o.shadowColor = "#000"),
          (o.shadowBlur = 4 * Utils.globalScale),
          this.drawText("FPS: " + this.lastFPS, 2, 10, 1, !0),
          o.restore();
      }
      this.hasEventListener("posttick") &&
        this.dispatchEvent("posttick", { target: this, delta: i }),
        (t = new Date().getTime() - e),
        (t = this.delay - t),
        1 > t && (t = 1),
        this.fps++;
    }
    this.started
      ? Stage.TIMER_MODE == Stage.TIMER_MODE_FRAME
        ? (this.tmMain = setTimeout(this.tick, t))
        : requestAnimationFrame(this.tick)
      : (this.lastTick = 0);
  }),
  (Stage.prototype.box2dSync = function (t) {
    for (var e, i = t.m_bodyList; i; i = i.m_next)
      i.sprite &&
        ((i.sprite.rotation = i.GetRotation()),
        (e = i.GetPosition()),
        (i.sprite.x = e.x),
        (i.sprite.y = e.y),
        i.sprite.hasEventListener("box2dsync") &&
          i.sprite.dispatchEvent("box2dsync", { target: i.sprite }));
  }),
  (Stage.prototype.processTouchEvent = function (t, e) {
    var i = t.length;
    !Stage.MULTITOUCH_ENABLED && i > 1 && (i = 1);
    for (var n = 0; i > n; n++) {
      var o = { clientX: t[n].clientX, clientY: t[n].clientY };
      this[e](o);
    }
  }),
  (Stage.prototype.prepareEventTouches = function (t, e) {
    return t[e] || (t[e] = [{ clientX: t.clientX, clientY: t.clientY }]), t[e];
  }),
  (Stage.prototype.restoreFocus = function () {
    this.inputController &&
      (window.focus && window.focus(),
      document.body.focus && document.body.focus(),
      this.inputController.focus && this.inputController.focus());
  }),
  (Stage.prototype.inputListeners = null),
  (Stage.prototype.addInputListeners = function (t) {
    if (
      ((t = t || this.inputController || this.canvas),
      this.removeInputListeners(),
      (this.inputController = t),
      !this.inputController)
    )
      return !1;
    (this.inputListeners = {}),
      (this.inputListeners[Utils.getTouchStartEvent()] = Utils.proxy(function (
        t
      ) {
        return Utils.touchScreen
          ? (this.restoreFocus(),
            this.processTouchEvent(
              this.prepareEventTouches(t, "changedTouches"),
              "checkMouseDown"
            ),
            this.processTouchEvent(
              this.prepareEventTouches(t, "changedTouches"),
              "checkClick"
            ),
            Utils.preventEvent(t))
          : void 0;
      },
      this)),
      (this.inputListeners[Utils.getTouchMoveEvent()] = Utils.proxy(function (
        t
      ) {
        return Utils.touchScreen
          ? (this.processTouchEvent(
              this.prepareEventTouches(t, "changedTouches"),
              "checkMouseMove"
            ),
            Utils.preventEvent(t))
          : void 0;
      },
      this)),
      (this.inputListeners[Utils.getTouchEndEvent()] = Utils.proxy(function (
        t
      ) {
        return Utils.touchScreen
          ? (this.processTouchEvent(
              this.prepareEventTouches(t, "changedTouches"),
              "checkMouseUp"
            ),
            Utils.preventEvent(t))
          : void 0;
      },
      this)),
      (this.inputListeners.click = Utils.proxy(function (t) {
        return Utils.touchScreen
          ? void 0
          : (this.restoreFocus(), this.checkClick(t), Utils.preventEvent(t));
      }, this)),
      (this.inputListeners.mousemove = Utils.proxy(function (t) {
        return Utils.touchScreen
          ? void 0
          : (this.checkMouseMove(t), Utils.preventEvent(t));
      }, this)),
      (this.inputListeners.mousedown = Utils.proxy(function (t) {
        return Utils.touchScreen
          ? void 0
          : (this.restoreFocus(),
            0 == t.button && this.checkMouseDown(t),
            Utils.preventEvent(t));
      }, this)),
      (this.inputListeners.mouseup = Utils.proxy(function (t) {
        return Utils.touchScreen
          ? void 0
          : (0 == t.button && this.checkMouseUp(t), Utils.preventEvent(t));
      }, this)),
      (this.inputListeners.contextmenu = Utils.proxy(function (t) {
        return Utils.touchScreen
          ? void 0
          : (this.restoreFocus(),
            this.checkContextMenu(t),
            Utils.preventEvent(t));
      }, this));
    for (var e in this.inputListeners)
      Utils.bindEvent(this.inputController, e, this.inputListeners[e]);
  }),
  (Stage.prototype.removeInputListeners = function () {
    if (this.inputController && this.inputListeners)
      for (var t in this.inputListeners)
        Utils.unbindEvent(this.inputController, t, this.inputListeners[t]);
    this.inputListeners = null;
  }),
  (Stage.MIN_DELTA = 500),
  (Stage.TIMER_MODE_FRAME = 0),
  (Stage.TIMER_MODE_TIME = 1),
  (Stage.TIMER_MODE = Stage.TIMER_MODE_FRAME),
  (Stage.MULTITOUCH_ENABLED = !0),
  (function () {
    var t = function (t) {
        setTimeout(t, 1e3 / 60);
      },
      e =
        window.requestAnimationFrame ||
        window.mozRequestAnimationFrame ||
        window.webkitRequestAnimationFrame ||
        window.msRequestAnimationFrame ||
        window.oRequestAnimationFrame ||
        t;
    if (Utils.detectMobileBrowser()) {
      var i = !1;
      !Utils.isAndroid() || Utils.isChrome() || Utils.isFirefox() || (i = !0),
        i && (e = t);
    }
    window.requestAnimationFrame = e;
  })();
var ExternalAPI = {
  type: "gamedistribution",
  stage: null,
  gameId: "",
  userId: "",
  init: function (t) {
    (ExternalAPI.gameId = t.gameId), (ExternalAPI.userId = t.userId);
  },
  postInit: function (t) {
    "function" == typeof t && t();
    // var e = {
    //   gameId: ExternalAPI.gameId,
    //   userId: ExternalAPI.userId,
    //   resumeGame: ExternalAPI.resumeGame,
    //   pauseGame: ExternalAPI.pauseGame,
    //   onInit: function (e) {
    //     console.log("Init:" + e);
    //     // gdApi.play();
    //      "function" == typeof t && t();
    //   },
    //   onError: function (t) {
    //     console.log("Error:" + t);
    //   },
    // };
    // return (
    //   (function (t, e, i, n, o, a, r) {
    //     (t.GameDistribution = o),
    //       (t[o] =
    //         t[o] ||
    //         function () {
    //           (t[o].q = t[o].q || []).push(arguments);
    //         }),
    //       (t[o].l = 1 * new Date()),
    //       (a = e.createElement(i)),
    //       (r = e.getElementsByTagName(i)[0]),
    //       (a.async = 1),
    //       (a.src = n),
    //       r.parentNode.insertBefore(a, r);
    //   })(
    //     window,
    //     document,
    //     "script",
    //     "./patch/gamedistribution/sdk.js?html5.api.gamedistribution.com/libs/gd/api.js",
    //     "gdApi"
    //   ),
    //   gdApi(e),
    //   !0
    // );
  },
  exec: function () {
    var t = arguments[0];
    if ("exec" != t && "function" == typeof ExternalAPI[t])
      return ExternalAPI[t].apply(
        ExternalAPI,
        Utils.getFunctionArguments(arguments, 1)
      );
  },
  setStage: function (t) {
    ExternalAPI.stage = t;
  },
  getStage: function () {
    return ExternalAPI.stage || window.stage || null;
  },
  resumeGame: function () {
    var t = ExternalAPI.getStage();
    t && t.start();
  },
  pauseGame: function () {
    var t = ExternalAPI.getStage();
    t && t.stop();
  },
  showAds: function () {
    try {
         GameAPI.GameBreak.request(pauseGame, resumeGame);
    //   gdApi.showBanner();
    } catch (t) {}
  },
  customLog: function (t) {
    // gdApi.customLog(t);
  },
};
!(function (t) {
  var e = t.sin,
    i = t.cos;
  (t.sin = function (t) {
    return 0 === t ? 0 : e(t);
  }),
    (t.cos = function (t) {
      return 0 === t ? 1 : i(t);
    });
})(Math);
var Prototype = {
  Version: "1.6.0.2",
  Browser: {
    IE: !(!window.attachEvent || window.opera),
    Opera: !!window.opera,
    WebKit: navigator.userAgent.indexOf("AppleWebKit/") > -1,
    Gecko:
      navigator.userAgent.indexOf("Gecko") > -1 &&
      -1 == navigator.userAgent.indexOf("KHTML"),
    MobileSafari: !!navigator.userAgent.match(/Apple.*Mobile.*Safari/),
  },
  BrowserFeatures: {
    XPath: !!document.evaluate,
    ElementExtensions: !!window.HTMLElement,
    SpecificElementExtensions:
      document.createElement("div").__proto__ &&
      document.createElement("div").__proto__ !==
        document.createElement("form").__proto__,
  },
  ScriptFragment: "<script[^>]*>([\\S\\s]*?)</script>",
  JSONFilter: /^\/\*-secure-([\s\S]*)\*\/\s*$/,
  emptyFunction: function () {},
  K: function (t) {
    return t;
  },
};
Prototype.Browser.MobileSafari &&
  (Prototype.BrowserFeatures.SpecificElementExtensions = !1);
var Class = {
  create: function () {
    function t() {
      this.initialize.apply(this, arguments);
    }
    var e = null,
      i = $A(arguments);
    if (
      (Object.isFunction(i[0]) && (e = i.shift()),
      Object.extend(t, Class.Methods),
      (t.superclass = e),
      (t.subclasses = []),
      e)
    ) {
      var n = function () {};
      (n.prototype = e.prototype),
        (t.prototype = new n()),
        e.subclasses.push(t);
    }
    for (var o = 0; o < i.length; o++) t.addMethods(i[o]);
    return (
      t.prototype.initialize ||
        (t.prototype.initialize = Prototype.emptyFunction),
      (t.prototype.constructor = t),
      t
    );
  },
};
Class.Methods = {
  addMethods: function (t) {
    var e = this.superclass && this.superclass.prototype,
      i = Object.keys(t);
    Object.keys({ toString: !0 }).length || i.push("toString", "valueOf");
    for (var n = 0, o = i.length; o > n; n++) {
      var a = i[n],
        r = t[a];
      if (e && Object.isFunction(r) && "$super" == r.argumentNames().first()) {
        var s = r;
        r = Object.extend(
          (function (t) {
            return function () {
              return e[t].apply(this, arguments);
            };
          })(a).wrap(s),
          {
            valueOf: function () {
              return s;
            },
            toString: function () {
              return s.toString();
            },
          }
        );
      }
      this.prototype[a] = r;
    }
    return this;
  },
};
var Abstract = {};
with (((Object.extend = function (t, e) {
  for (var i in e) t[i] = e[i];
  return t;
}),
Object.extend(Object, {
  inspect: function (t) {
    try {
      return Object.isUndefined(t)
        ? "undefined"
        : null === t
        ? "null"
        : t.inspect
        ? t.inspect()
        : String(t);
    } catch (e) {
      if (e instanceof RangeError) return "...";
      throw e;
    }
  },
  toQueryString: function (t) {
    return $H(t).toQueryString();
  },
  toHTML: function (t) {
    return t && t.toHTML ? t.toHTML() : String.interpret(t);
  },
  keys: function (t) {
    var e = [];
    for (var i in t) e.push(i);
    return e;
  },
  values: function (t) {
    var e = [];
    for (var i in t) e.push(t[i]);
    return e;
  },
  clone: function (t) {
    return Object.extend({}, t);
  },
  isElement: function (t) {
    return t && 1 == t.nodeType;
  },
  isArray: function (t) {
    return null != t && "object" == typeof t && "splice" in t && "join" in t;
  },
  isHash: function (t) {
    return t instanceof Hash;
  },
  isFunction: function (t) {
    return "function" == typeof t;
  },
  isString: function (t) {
    return "string" == typeof t;
  },
  isNumber: function (t) {
    return "number" == typeof t;
  },
  isUndefined: function (t) {
    return "undefined" == typeof t;
  },
}),
Object.extend(Function.prototype, {
  argumentNames: function () {
    var t = this.toString()
      .match(/^[\s\(]*function[^(]*\((.*?)\)/)[1]
      .split(",")
      .invoke("strip");
    return 1 != t.length || t[0] ? t : [];
  },
  bind: function () {
    if (arguments.length < 2 && Object.isUndefined(arguments[0])) return this;
    var t = this,
      e = $A(arguments),
      i = e.shift();
    return function () {
      return t.apply(i, e.concat($A(arguments)));
    };
  },
  bindAsEventListener: function () {
    var t = this,
      e = $A(arguments),
      i = e.shift();
    return function (n) {
      return t.apply(i, [n || window.event].concat(e));
    };
  },
  curry: function () {
    if (!arguments.length) return this;
    var t = this,
      e = $A(arguments);
    return function () {
      return t.apply(this, e.concat($A(arguments)));
    };
  },
  delay: function () {
    var t = this,
      e = $A(arguments),
      i = 1e3 * e.shift();
    return window.setTimeout(function () {
      return t.apply(t, e);
    }, i);
  },
  wrap: function (t) {
    var e = this;
    return function () {
      return t.apply(this, [e.bind(this)].concat($A(arguments)));
    };
  },
  methodize: function () {
    if (this._methodized) return this._methodized;
    var t = this;
    return (this._methodized = function () {
      return t.apply(null, [this].concat($A(arguments)));
    });
  },
}),
(Function.prototype.defer = Function.prototype.delay.curry(0.01)),
Object.extend(String, {
  interpret: function (t) {
    return null == t ? "" : String(t);
  },
  specialChar: {
    "\b": "\\b",
    "	": "\\t",
    "\n": "\\n",
    "\f": "\\f",
    "\r": "\\r",
    "\\": "\\\\",
  },
}),
Object.extend(String.prototype, {
  gsub: function (t, e) {
    var i,
      n = "",
      o = this;
    for (e = arguments.callee.prepareReplacement(e); o.length > 0; )
      (i = o.match(t))
        ? ((n += o.slice(0, i.index)),
          (n += String.interpret(e(i))),
          (o = o.slice(i.index + i[0].length)))
        : ((n += o), (o = ""));
    return n;
  },
  sub: function (t, e, i) {
    return (
      (e = this.gsub.prepareReplacement(e)),
      (i = Object.isUndefined(i) ? 1 : i),
      this.gsub(t, function (t) {
        return --i < 0 ? t[0] : e(t);
      })
    );
  },
  scan: function (t, e) {
    return this.gsub(t, e), String(this);
  },
  truncate: function (t, e) {
    return (
      (t = t || 30),
      (e = Object.isUndefined(e) ? "..." : e),
      this.length > t ? this.slice(0, t - e.length) + e : String(this)
    );
  },
  strip: function () {
    return this.replace(/^\s+/, "").replace(/\s+$/, "");
  },
  stripTags: function () {
    return this.replace(/<\/?[^>]+>/gi, "");
  },
  stripScripts: function () {
    return this.replace(new RegExp(Prototype.ScriptFragment, "img"), "");
  },
  extractScripts: function () {
    var t = new RegExp(Prototype.ScriptFragment, "img"),
      e = new RegExp(Prototype.ScriptFragment, "im");
    return (this.match(t) || []).map(function (t) {
      return (t.match(e) || ["", ""])[1];
    });
  },
  evalScripts: function () {
    return this.extractScripts().map(function (script) {
      return eval(script);
    });
  },
  escapeHTML: function () {
    var t = arguments.callee;
    return (t.text.data = this), t.div.innerHTML;
  },
  unescapeHTML: function () {
    var t = new Element("div");
    return (
      (t.innerHTML = this.stripTags()),
      t.childNodes[0]
        ? t.childNodes.length > 1
          ? $A(t.childNodes).inject("", function (t, e) {
              return t + e.nodeValue;
            })
          : t.childNodes[0].nodeValue
        : ""
    );
  },
  toQueryParams: function (t) {
    var e = this.strip().match(/([^?#]*)(#.*)?$/);
    return e
      ? e[1].split(t || "&").inject({}, function (t, e) {
          if ((e = e.split("="))[0]) {
            var i = decodeURIComponent(e.shift()),
              n = e.length > 1 ? e.join("=") : e[0];
            void 0 != n && (n = decodeURIComponent(n)),
              i in t
                ? (Object.isArray(t[i]) || (t[i] = [t[i]]), t[i].push(n))
                : (t[i] = n);
          }
          return t;
        })
      : {};
  },
  toArray: function () {
    return this.split("");
  },
  succ: function () {
    return (
      this.slice(0, this.length - 1) +
      String.fromCharCode(this.charCodeAt(this.length - 1) + 1)
    );
  },
  times: function (t) {
    return 1 > t ? "" : new Array(t + 1).join(this);
  },
  camelize: function () {
    var t = this.split("-"),
      e = t.length;
    if (1 == e) return t[0];
    for (
      var i =
          "-" == this.charAt(0)
            ? t[0].charAt(0).toUpperCase() + t[0].substring(1)
            : t[0],
        n = 1;
      e > n;
      n++
    )
      i += t[n].charAt(0).toUpperCase() + t[n].substring(1);
    return i;
  },
  capitalize: function () {
    return this.charAt(0).toUpperCase() + this.substring(1).toLowerCase();
  },
  underscore: function () {
    return this.gsub(/::/, "/")
      .gsub(/([A-Z]+)([A-Z][a-z])/, "#{1}_#{2}")
      .gsub(/([a-z\d])([A-Z])/, "#{1}_#{2}")
      .gsub(/-/, "_")
      .toLowerCase();
  },
  dasherize: function () {
    return this.gsub(/_/, "-");
  },
  inspect: function (t) {
    var e = this.gsub(/[\x00-\x1f\\]/, function (t) {
      var e = String.specialChar[t[0]];
      return e ? e : "\\u00" + t[0].charCodeAt().toPaddedString(2, 16);
    });
    return t
      ? '"' + e.replace(/"/g, '\\"') + '"'
      : "'" + e.replace(/'/g, "\\'") + "'";
  },
  include: function (t) {
    return this.indexOf(t) > -1;
  },
  startsWith: function (t) {
    return 0 === this.indexOf(t);
  },
  endsWith: function (t) {
    var e = this.length - t.length;
    return e >= 0 && this.lastIndexOf(t) === e;
  },
  empty: function () {
    return "" == this;
  },
  blank: function () {
    return /^\s*$/.test(this);
  },
  interpolate: function (t, e) {
    return new Template(this, e).evaluate(t);
  },
}),
(Prototype.Browser.WebKit || Prototype.Browser.IE) &&
  Object.extend(String.prototype, {
    escapeHTML: function () {
      return this.replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    },
    unescapeHTML: function () {
      return this.replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">");
    },
  }),
(String.prototype.gsub.prepareReplacement = function (t) {
  if (Object.isFunction(t)) return t;
  var e = new Template(t);
  return function (t) {
    return e.evaluate(t);
  };
}),
(String.prototype.parseQuery = String.prototype.toQueryParams),
Object.extend(String.prototype.escapeHTML, {
  div: document.createElement("div"),
  text: document.createTextNode(""),
}),
String.prototype.escapeHTML))
  div.appendChild(text);
var Template = Class.create({
  initialize: function (t, e) {
    (this.template = t.toString()), (this.pattern = e || Template.Pattern);
  },
  evaluate: function (t) {
    return (
      Object.isFunction(t.toTemplateReplacements) &&
        (t = t.toTemplateReplacements()),
      this.template.gsub(this.pattern, function (e) {
        if (null == t) return "";
        var i = e[1] || "";
        if ("\\" == i) return e[2];
        var n = t,
          o = e[3],
          a = /^([^.[]+|\[((?:.*?[^\\])?)\])(\.|\[|$)/;
        if (((e = a.exec(o)), null == e)) return i;
        for (; null != e; ) {
          var r = e[1].startsWith("[") ? e[2].gsub("\\\\]", "]") : e[1];
          if (((n = n[r]), null == n || "" == e[3])) break;
          (o = o.substring("[" == e[3] ? e[1].length : e[0].length)),
            (e = a.exec(o));
        }
        return i + String.interpret(n);
      })
    );
  },
});
Template.Pattern = /(^|.|\r|\n)(#\{(.*?)\})/;
var $break = {},
  Enumerable = {
    each: function (t, e) {
      var i = 0;
      t = t.bind(e);
      try {
        this._each(function (e) {
          t(e, i++);
        });
      } catch (n) {
        if (n != $break) throw n;
      }
      return this;
    },
    eachSlice: function (t, e, i) {
      e = e ? e.bind(i) : Prototype.K;
      for (var n = -t, o = [], a = this.toArray(); (n += t) < a.length; )
        o.push(a.slice(n, n + t));
      return o.collect(e, i);
    },
    all: function (t, e) {
      t = t ? t.bind(e) : Prototype.K;
      var i = !0;
      return (
        this.each(function (e, n) {
          if (((i = i && !!t(e, n)), !i)) throw $break;
        }),
        i
      );
    },
    any: function (t, e) {
      t = t ? t.bind(e) : Prototype.K;
      var i = !1;
      return (
        this.each(function (e, n) {
          if ((i = !!t(e, n))) throw $break;
        }),
        i
      );
    },
    collect: function (t, e) {
      t = t ? t.bind(e) : Prototype.K;
      var i = [];
      return (
        this.each(function (e, n) {
          i.push(t(e, n));
        }),
        i
      );
    },
    detect: function (t, e) {
      t = t.bind(e);
      var i;
      return (
        this.each(function (e, n) {
          if (t(e, n)) throw ((i = e), $break);
        }),
        i
      );
    },
    findAll: function (t, e) {
      t = t.bind(e);
      var i = [];
      return (
        this.each(function (e, n) {
          t(e, n) && i.push(e);
        }),
        i
      );
    },
    grep: function (t, e, i) {
      e = e ? e.bind(i) : Prototype.K;
      var n = [];
      return (
        Object.isString(t) && (t = new RegExp(t)),
        this.each(function (i, o) {
          t.match(i) && n.push(e(i, o));
        }),
        n
      );
    },
    include: function (t) {
      if (Object.isFunction(this.indexOf) && -1 != this.indexOf(t)) return !0;
      var e = !1;
      return (
        this.each(function (i) {
          if (i == t) throw ((e = !0), $break);
        }),
        e
      );
    },
    inGroupsOf: function (t, e) {
      return (
        (e = Object.isUndefined(e) ? null : e),
        this.eachSlice(t, function (i) {
          for (; i.length < t; ) i.push(e);
          return i;
        })
      );
    },
    inject: function (t, e, i) {
      return (
        (e = e.bind(i)),
        this.each(function (i, n) {
          t = e(t, i, n);
        }),
        t
      );
    },
    invoke: function (t) {
      var e = $A(arguments).slice(1);
      return this.map(function (i) {
        return i[t].apply(i, e);
      });
    },
    max: function (t, e) {
      t = t ? t.bind(e) : Prototype.K;
      var i;
      return (
        this.each(function (e, n) {
          (e = t(e, n)), (null == i || e >= i) && (i = e);
        }),
        i
      );
    },
    min: function (t, e) {
      t = t ? t.bind(e) : Prototype.K;
      var i;
      return (
        this.each(function (e, n) {
          (e = t(e, n)), (null == i || i > e) && (i = e);
        }),
        i
      );
    },
    partition: function (t, e) {
      t = t ? t.bind(e) : Prototype.K;
      var i = [],
        n = [];
      return (
        this.each(function (e, o) {
          (t(e, o) ? i : n).push(e);
        }),
        [i, n]
      );
    },
    pluck: function (t) {
      var e = [];
      return (
        this.each(function (i) {
          e.push(i[t]);
        }),
        e
      );
    },
    reject: function (t, e) {
      t = t.bind(e);
      var i = [];
      return (
        this.each(function (e, n) {
          t(e, n) || i.push(e);
        }),
        i
      );
    },
    sortBy: function (t, e) {
      return (
        (t = t.bind(e)),
        this.map(function (e, i) {
          return { value: e, criteria: t(e, i) };
        })
          .sort(function (t, e) {
            var i = t.criteria,
              n = e.criteria;
            return n > i ? -1 : i > n ? 1 : 0;
          })
          .pluck("value")
      );
    },
    toArray: function () {
      return this.map();
    },
    zip: function () {
      var t = Prototype.K,
        e = $A(arguments);
      Object.isFunction(e.last()) && (t = e.pop());
      var i = [this].concat(e).map($A);
      return this.map(function (e, n) {
        return t(i.pluck(n));
      });
    },
    size: function () {
      return this.toArray().length;
    },
    inspect: function () {
      return "#<Enumerable:" + this.toArray().inspect() + ">";
    },
  };
Object.extend(Enumerable, {
  map: Enumerable.collect,
  find: Enumerable.detect,
  select: Enumerable.findAll,
  filter: Enumerable.findAll,
  member: Enumerable.include,
  entries: Enumerable.toArray,
  every: Enumerable.all,
  some: Enumerable.any,
}),
  Prototype.Browser.WebKit &&
    ($A = function (t) {
      if (!t) return [];
      if ((!Object.isFunction(t) || "[object NodeList]" != t) && t.toArray)
        return t.toArray();
      for (var e = t.length || 0, i = new Array(e); e--; ) i[e] = t[e];
      return i;
    });
var b2Settings = Class.create();
(b2Settings.prototype = { initialize: function () {} }),
  (b2Settings.USHRT_MAX = 65535),
  (b2Settings.b2_pi = Math.PI),
  (b2Settings.b2_massUnitsPerKilogram = 1),
  (b2Settings.b2_timeUnitsPerSecond = 1),
  (b2Settings.b2_lengthUnitsPerMeter = 30),
  (b2Settings.b2_maxManifoldPoints = 2),
  (b2Settings.b2_maxShapesPerBody = 64),
  (b2Settings.b2_maxPolyVertices = 8),
  (b2Settings.b2_maxProxies = 1024),
  (b2Settings.b2_maxPairs = 8 * b2Settings.b2_maxProxies),
  (b2Settings.b2_linearSlop = 0.005 * b2Settings.b2_lengthUnitsPerMeter),
  (b2Settings.b2_angularSlop = (2 / 180) * b2Settings.b2_pi),
  (b2Settings.b2_velocityThreshold =
    (1 * b2Settings.b2_lengthUnitsPerMeter) / b2Settings.b2_timeUnitsPerSecond),
  (b2Settings.b2_maxLinearCorrection = 0.2 * b2Settings.b2_lengthUnitsPerMeter),
  (b2Settings.b2_maxAngularCorrection = (8 / 180) * b2Settings.b2_pi),
  (b2Settings.b2_contactBaumgarte = 0.2),
  (b2Settings.b2_timeToSleep = 0.5 * b2Settings.b2_timeUnitsPerSecond),
  (b2Settings.b2_linearSleepTolerance =
    (0.01 * b2Settings.b2_lengthUnitsPerMeter) /
    b2Settings.b2_timeUnitsPerSecond),
  (b2Settings.b2_angularSleepTolerance =
    2 / 180 / b2Settings.b2_timeUnitsPerSecond),
  (b2Settings.b2Assert = function (t) {
    if (!t) {
      var e;
      e.x++;
    }
  });
var b2Vec2 = Class.create();
(b2Vec2.prototype = {
  initialize: function (t, e) {
    (this.x = t), (this.y = e);
  },
  SetZero: function () {
    (this.x = 0), (this.y = 0);
  },
  Set: function (t, e) {
    (this.x = t), (this.y = e);
  },
  SetV: function (t) {
    (this.x = t.x), (this.y = t.y);
  },
  Negative: function () {
    return new b2Vec2(-this.x, -this.y);
  },
  Copy: function () {
    return new b2Vec2(this.x, this.y);
  },
  Add: function (t) {
    (this.x += t.x), (this.y += t.y);
  },
  Subtract: function (t) {
    (this.x -= t.x), (this.y -= t.y);
  },
  Multiply: function (t) {
    (this.x *= t), (this.y *= t);
  },
  MulM: function (t) {
    var e = this.x;
    (this.x = t.col1.x * e + t.col2.x * this.y),
      (this.y = t.col1.y * e + t.col2.y * this.y);
  },
  MulTM: function (t) {
    var e = b2Math.b2Dot(this, t.col1);
    (this.y = b2Math.b2Dot(this, t.col2)), (this.x = e);
  },
  CrossVF: function (t) {
    var e = this.x;
    (this.x = t * this.y), (this.y = -t * e);
  },
  CrossFV: function (t) {
    var e = this.x;
    (this.x = -t * this.y), (this.y = t * e);
  },
  MinV: function (t) {
    (this.x = this.x < t.x ? this.x : t.x),
      (this.y = this.y < t.y ? this.y : t.y);
  },
  MaxV: function (t) {
    (this.x = this.x > t.x ? this.x : t.x),
      (this.y = this.y > t.y ? this.y : t.y);
  },
  Abs: function () {
    (this.x = Math.abs(this.x)), (this.y = Math.abs(this.y));
  },
  Length: function () {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  },
  Normalize: function () {
    var t = this.Length();
    if (t < Number.MIN_VALUE) return 0;
    var e = 1 / t;
    return (this.x *= e), (this.y *= e), t;
  },
  IsValid: function () {
    return b2Math.b2IsValid(this.x) && b2Math.b2IsValid(this.y);
  },
  x: null,
  y: null,
}),
  (b2Vec2.Make = function (t, e) {
    return new b2Vec2(t, e);
  });
var b2Mat22 = Class.create();
b2Mat22.prototype = {
  initialize: function (t, e, i) {
    if (
      (null == t && (t = 0),
      (this.col1 = new b2Vec2()),
      (this.col2 = new b2Vec2()),
      null != e && null != i)
    )
      this.col1.SetV(e), this.col2.SetV(i);
    else {
      var n = Math.cos(t),
        o = Math.sin(t);
      (this.col1.x = n),
        (this.col2.x = -o),
        (this.col1.y = o),
        (this.col2.y = n);
    }
  },
  Set: function (t) {
    var e = Math.cos(t),
      i = Math.sin(t);
    (this.col1.x = e), (this.col2.x = -i), (this.col1.y = i), (this.col2.y = e);
  },
  SetVV: function (t, e) {
    this.col1.SetV(t), this.col2.SetV(e);
  },
  Copy: function () {
    return new b2Mat22(0, this.col1, this.col2);
  },
  SetM: function (t) {
    this.col1.SetV(t.col1), this.col2.SetV(t.col2);
  },
  AddM: function (t) {
    (this.col1.x += t.col1.x),
      (this.col1.y += t.col1.y),
      (this.col2.x += t.col2.x),
      (this.col2.y += t.col2.y);
  },
  SetIdentity: function () {
    (this.col1.x = 1), (this.col2.x = 0), (this.col1.y = 0), (this.col2.y = 1);
  },
  SetZero: function () {
    (this.col1.x = 0), (this.col2.x = 0), (this.col1.y = 0), (this.col2.y = 0);
  },
  Invert: function (t) {
    var e = this.col1.x,
      i = this.col2.x,
      n = this.col1.y,
      o = this.col2.y,
      a = e * o - i * n;
    return (
      (a = 1 / a),
      (t.col1.x = a * o),
      (t.col2.x = -a * i),
      (t.col1.y = -a * n),
      (t.col2.y = a * e),
      t
    );
  },
  Solve: function (t, e, i) {
    var n = this.col1.x,
      o = this.col2.x,
      a = this.col1.y,
      r = this.col2.y,
      s = n * r - o * a;
    return (
      (s = 1 / s), (t.x = s * (r * e - o * i)), (t.y = s * (n * i - a * e)), t
    );
  },
  Abs: function () {
    this.col1.Abs(), this.col2.Abs();
  },
  col1: new b2Vec2(),
  col2: new b2Vec2(),
};
var b2Math = Class.create();
(b2Math.prototype = { initialize: function () {} }),
  (b2Math.b2IsValid = function (t) {
    return isFinite(t);
  }),
  (b2Math.b2Dot = function (t, e) {
    return t.x * e.x + t.y * e.y;
  }),
  (b2Math.b2CrossVV = function (t, e) {
    return t.x * e.y - t.y * e.x;
  }),
  (b2Math.b2CrossVF = function (t, e) {
    var i = new b2Vec2(e * t.y, -e * t.x);
    return i;
  }),
  (b2Math.b2CrossFV = function (t, e) {
    var i = new b2Vec2(-t * e.y, t * e.x);
    return i;
  }),
  (b2Math.b2MulMV = function (t, e) {
    var i = new b2Vec2(
      t.col1.x * e.x + t.col2.x * e.y,
      t.col1.y * e.x + t.col2.y * e.y
    );
    return i;
  }),
  (b2Math.b2MulTMV = function (t, e) {
    var i = new b2Vec2(b2Math.b2Dot(e, t.col1), b2Math.b2Dot(e, t.col2));
    return i;
  }),
  (b2Math.AddVV = function (t, e) {
    var i = new b2Vec2(t.x + e.x, t.y + e.y);
    return i;
  }),
  (b2Math.SubtractVV = function (t, e) {
    var i = new b2Vec2(t.x - e.x, t.y - e.y);
    return i;
  }),
  (b2Math.MulFV = function (t, e) {
    var i = new b2Vec2(t * e.x, t * e.y);
    return i;
  }),
  (b2Math.AddMM = function (t, e) {
    var i = new b2Mat22(
      0,
      b2Math.AddVV(t.col1, e.col1),
      b2Math.AddVV(t.col2, e.col2)
    );
    return i;
  }),
  (b2Math.b2MulMM = function (t, e) {
    var i = new b2Mat22(
      0,
      b2Math.b2MulMV(t, e.col1),
      b2Math.b2MulMV(t, e.col2)
    );
    return i;
  }),
  (b2Math.b2MulTMM = function (t, e) {
    var i = new b2Vec2(
        b2Math.b2Dot(t.col1, e.col1),
        b2Math.b2Dot(t.col2, e.col1)
      ),
      n = new b2Vec2(
        b2Math.b2Dot(t.col1, e.col2),
        b2Math.b2Dot(t.col2, e.col2)
      ),
      o = new b2Mat22(0, i, n);
    return o;
  }),
  (b2Math.b2Abs = function (t) {
    return t > 0 ? t : -t;
  }),
  (b2Math.b2AbsV = function (t) {
    var e = new b2Vec2(b2Math.b2Abs(t.x), b2Math.b2Abs(t.y));
    return e;
  }),
  (b2Math.b2AbsM = function (t) {
    var e = new b2Mat22(0, b2Math.b2AbsV(t.col1), b2Math.b2AbsV(t.col2));
    return e;
  }),
  (b2Math.b2Min = function (t, e) {
    return e > t ? t : e;
  }),
  (b2Math.b2MinV = function (t, e) {
    var i = new b2Vec2(b2Math.b2Min(t.x, e.x), b2Math.b2Min(t.y, e.y));
    return i;
  }),
  (b2Math.b2Max = function (t, e) {
    return t > e ? t : e;
  }),
  (b2Math.b2MaxV = function (t, e) {
    var i = new b2Vec2(b2Math.b2Max(t.x, e.x), b2Math.b2Max(t.y, e.y));
    return i;
  }),
  (b2Math.b2Clamp = function (t, e, i) {
    return b2Math.b2Max(e, b2Math.b2Min(t, i));
  }),
  (b2Math.b2ClampV = function (t, e, i) {
    return b2Math.b2MaxV(e, b2Math.b2MinV(t, i));
  }),
  (b2Math.b2Swap = function (t, e) {
    var i = t[0];
    (t[0] = e[0]), (e[0] = i);
  }),
  (b2Math.b2Random = function () {
    return 2 * Math.random() - 1;
  }),
  (b2Math.b2NextPowerOfTwo = function (t) {
    return (
      (t |= (t >> 1) & 2147483647),
      (t |= (t >> 2) & 1073741823),
      (t |= (t >> 4) & 268435455),
      (t |= (t >> 8) & 16777215),
      (t |= (t >> 16) & 65535),
      t + 1
    );
  }),
  (b2Math.b2IsPowerOfTwo = function (t) {
    var e = t > 0 && 0 == (t & (t - 1));
    return e;
  }),
  (b2Math.tempVec2 = new b2Vec2()),
  (b2Math.tempVec3 = new b2Vec2()),
  (b2Math.tempVec4 = new b2Vec2()),
  (b2Math.tempVec5 = new b2Vec2()),
  (b2Math.tempMat = new b2Mat22());
var b2AABB = Class.create();
b2AABB.prototype = {
  IsValid: function () {
    var t = this.maxVertex.x,
      e = this.maxVertex.y;
    (t = this.maxVertex.x),
      (e = this.maxVertex.y),
      (t -= this.minVertex.x),
      (e -= this.minVertex.y);
    var i = t >= 0 && e >= 0;
    return (i = i && this.minVertex.IsValid() && this.maxVertex.IsValid());
  },
  minVertex: new b2Vec2(),
  maxVertex: new b2Vec2(),
  initialize: function () {
    (this.minVertex = new b2Vec2()), (this.maxVertex = new b2Vec2());
  },
};
var b2Bound = Class.create();
b2Bound.prototype = {
  IsLower: function () {
    return 0 == (1 & this.value);
  },
  IsUpper: function () {
    return 1 == (1 & this.value);
  },
  Swap: function (t) {
    var e = this.value,
      i = this.proxyId,
      n = this.stabbingCount;
    (this.value = t.value),
      (this.proxyId = t.proxyId),
      (this.stabbingCount = t.stabbingCount),
      (t.value = e),
      (t.proxyId = i),
      (t.stabbingCount = n);
  },
  value: 0,
  proxyId: 0,
  stabbingCount: 0,
  initialize: function () {},
};
var b2BoundValues = Class.create();
b2BoundValues.prototype = {
  lowerValues: [0, 0],
  upperValues: [0, 0],
  initialize: function () {
    (this.lowerValues = [0, 0]), (this.upperValues = [0, 0]);
  },
};
var b2Pair = Class.create();
(b2Pair.prototype = {
  SetBuffered: function () {
    this.status |= b2Pair.e_pairBuffered;
  },
  ClearBuffered: function () {
    this.status &= ~b2Pair.e_pairBuffered;
  },
  IsBuffered: function () {
    return (this.status & b2Pair.e_pairBuffered) == b2Pair.e_pairBuffered;
  },
  SetRemoved: function () {
    this.status |= b2Pair.e_pairRemoved;
  },
  ClearRemoved: function () {
    this.status &= ~b2Pair.e_pairRemoved;
  },
  IsRemoved: function () {
    return (this.status & b2Pair.e_pairRemoved) == b2Pair.e_pairRemoved;
  },
  SetFinal: function () {
    this.status |= b2Pair.e_pairFinal;
  },
  IsFinal: function () {
    return (this.status & b2Pair.e_pairFinal) == b2Pair.e_pairFinal;
  },
  userData: null,
  proxyId1: 0,
  proxyId2: 0,
  next: 0,
  status: 0,
  initialize: function () {},
}),
  (b2Pair.b2_nullPair = b2Settings.USHRT_MAX),
  (b2Pair.b2_nullProxy = b2Settings.USHRT_MAX),
  (b2Pair.b2_tableCapacity = b2Settings.b2_maxPairs),
  (b2Pair.b2_tableMask = b2Pair.b2_tableCapacity - 1),
  (b2Pair.e_pairBuffered = 1),
  (b2Pair.e_pairRemoved = 2),
  (b2Pair.e_pairFinal = 4);
var b2PairCallback = Class.create();
b2PairCallback.prototype = {
  PairAdded: function () {
    return null;
  },
  PairRemoved: function () {},
  initialize: function () {},
};
var b2BufferedPair = Class.create();
b2BufferedPair.prototype = {
  proxyId1: 0,
  proxyId2: 0,
  initialize: function () {},
};
var b2PairManager = Class.create();
(b2PairManager.prototype = {
  initialize: function () {
    var t = 0;
    for (
      this.m_hashTable = new Array(b2Pair.b2_tableCapacity), t = 0;
      t < b2Pair.b2_tableCapacity;
      ++t
    )
      this.m_hashTable[t] = b2Pair.b2_nullPair;
    for (
      this.m_pairs = new Array(b2Settings.b2_maxPairs), t = 0;
      t < b2Settings.b2_maxPairs;
      ++t
    )
      this.m_pairs[t] = new b2Pair();
    for (
      this.m_pairBuffer = new Array(b2Settings.b2_maxPairs), t = 0;
      t < b2Settings.b2_maxPairs;
      ++t
    )
      this.m_pairBuffer[t] = new b2BufferedPair();
    for (t = 0; t < b2Settings.b2_maxPairs; ++t)
      (this.m_pairs[t].proxyId1 = b2Pair.b2_nullProxy),
        (this.m_pairs[t].proxyId2 = b2Pair.b2_nullProxy),
        (this.m_pairs[t].userData = null),
        (this.m_pairs[t].status = 0),
        (this.m_pairs[t].next = t + 1);
    (this.m_pairs[b2Settings.b2_maxPairs - 1].next = b2Pair.b2_nullPair),
      (this.m_pairCount = 0);
  },
  Initialize: function (t, e) {
    (this.m_broadPhase = t), (this.m_callback = e);
  },
  AddBufferedPair: function (t, e) {
    var i = this.AddPair(t, e);
    0 == i.IsBuffered() &&
      (i.SetBuffered(),
      (this.m_pairBuffer[this.m_pairBufferCount].proxyId1 = i.proxyId1),
      (this.m_pairBuffer[this.m_pairBufferCount].proxyId2 = i.proxyId2),
      ++this.m_pairBufferCount),
      i.ClearRemoved(),
      b2BroadPhase.s_validate && this.ValidateBuffer();
  },
  RemoveBufferedPair: function (t, e) {
    var i = this.Find(t, e);
    null != i &&
      (0 == i.IsBuffered() &&
        (i.SetBuffered(),
        (this.m_pairBuffer[this.m_pairBufferCount].proxyId1 = i.proxyId1),
        (this.m_pairBuffer[this.m_pairBufferCount].proxyId2 = i.proxyId2),
        ++this.m_pairBufferCount),
      i.SetRemoved(),
      b2BroadPhase.s_validate && this.ValidateBuffer());
  },
  Commit: function () {
    var t = 0,
      e = 0,
      i = this.m_broadPhase.m_proxyPool;
    for (t = 0; t < this.m_pairBufferCount; ++t) {
      var n = this.Find(
        this.m_pairBuffer[t].proxyId1,
        this.m_pairBuffer[t].proxyId2
      );
      n.ClearBuffered();
      var o = i[n.proxyId1],
        a = i[n.proxyId2];
      n.IsRemoved()
        ? (1 == n.IsFinal() &&
            this.m_callback.PairRemoved(o.userData, a.userData, n.userData),
          (this.m_pairBuffer[e].proxyId1 = n.proxyId1),
          (this.m_pairBuffer[e].proxyId2 = n.proxyId2),
          ++e)
        : 0 == n.IsFinal() &&
          ((n.userData = this.m_callback.PairAdded(o.userData, a.userData)),
          n.SetFinal());
    }
    for (t = 0; e > t; ++t)
      this.RemovePair(
        this.m_pairBuffer[t].proxyId1,
        this.m_pairBuffer[t].proxyId2
      );
    (this.m_pairBufferCount = 0),
      b2BroadPhase.s_validate && this.ValidateTable();
  },
  AddPair: function (t, e) {
    if (t > e) {
      var i = t;
      (t = e), (e = i);
    }
    var n = b2PairManager.Hash(t, e) & b2Pair.b2_tableMask,
      o = (o = this.FindHash(t, e, n));
    if (null != o) return o;
    var a = this.m_freePair;
    return (
      (o = this.m_pairs[a]),
      (this.m_freePair = o.next),
      (o.proxyId1 = t),
      (o.proxyId2 = e),
      (o.status = 0),
      (o.userData = null),
      (o.next = this.m_hashTable[n]),
      (this.m_hashTable[n] = a),
      ++this.m_pairCount,
      o
    );
  },
  RemovePair: function (t, e) {
    if (t > e) {
      var i = t;
      (t = e), (e = i);
    }
    for (
      var n = b2PairManager.Hash(t, e) & b2Pair.b2_tableMask,
        o = this.m_hashTable[n],
        a = null;
      o != b2Pair.b2_nullPair;

    ) {
      if (b2PairManager.Equals(this.m_pairs[o], t, e)) {
        var r = o;
        a
          ? (a.next = this.m_pairs[o].next)
          : (this.m_hashTable[n] = this.m_pairs[o].next);
        var s = this.m_pairs[r],
          l = s.userData;
        return (
          (s.next = this.m_freePair),
          (s.proxyId1 = b2Pair.b2_nullProxy),
          (s.proxyId2 = b2Pair.b2_nullProxy),
          (s.userData = null),
          (s.status = 0),
          (this.m_freePair = r),
          --this.m_pairCount,
          l
        );
      }
      (a = this.m_pairs[o]), (o = a.next);
    }
    return null;
  },
  Find: function (t, e) {
    if (t > e) {
      var i = t;
      (t = e), (e = i);
    }
    var n = b2PairManager.Hash(t, e) & b2Pair.b2_tableMask;
    return this.FindHash(t, e, n);
  },
  FindHash: function (t, e, i) {
    for (
      var n = this.m_hashTable[i];
      n != b2Pair.b2_nullPair &&
      0 == b2PairManager.Equals(this.m_pairs[n], t, e);

    )
      n = this.m_pairs[n].next;
    return n == b2Pair.b2_nullPair ? null : this.m_pairs[n];
  },
  ValidateBuffer: function () {},
  ValidateTable: function () {},
  m_broadPhase: null,
  m_callback: null,
  m_pairs: null,
  m_freePair: 0,
  m_pairCount: 0,
  m_pairBuffer: null,
  m_pairBufferCount: 0,
  m_hashTable: null,
}),
  (b2PairManager.Hash = function (t, e) {
    var i = ((e << 16) & 4294901760) | t;
    return (
      (i = ~i + ((i << 15) & 4294934528)),
      (i ^= (i >> 12) & 1048575),
      (i += (i << 2) & 4294967292),
      (i ^= (i >> 4) & 268435455),
      (i = 2057 * i),
      (i ^= (i >> 16) & 65535)
    );
  }),
  (b2PairManager.Equals = function (t, e, i) {
    return t.proxyId1 == e && t.proxyId2 == i;
  }),
  (b2PairManager.EqualsPair = function (t, e) {
    return t.proxyId1 == e.proxyId1 && t.proxyId2 == e.proxyId2;
  });
var b2BroadPhase = Class.create();
(b2BroadPhase.prototype = {
  initialize: function (t, e) {
    (this.m_pairManager = new b2PairManager()),
      (this.m_proxyPool = new Array(b2Settings.b2_maxPairs)),
      (this.m_bounds = new Array(2 * b2Settings.b2_maxProxies)),
      (this.m_queryResults = new Array(b2Settings.b2_maxProxies)),
      (this.m_quantizationFactor = new b2Vec2());
    var i = 0;
    for (
      this.m_pairManager.Initialize(this, e),
        this.m_worldAABB = t,
        this.m_proxyCount = 0,
        i = 0;
      i < b2Settings.b2_maxProxies;
      i++
    )
      this.m_queryResults[i] = 0;
    for (this.m_bounds = new Array(2), i = 0; 2 > i; i++) {
      this.m_bounds[i] = new Array(2 * b2Settings.b2_maxProxies);
      for (var n = 0; n < 2 * b2Settings.b2_maxProxies; n++)
        this.m_bounds[i][n] = new b2Bound();
    }
    var o = t.maxVertex.x,
      a = t.maxVertex.y;
    (o -= t.minVertex.x),
      (a -= t.minVertex.y),
      (this.m_quantizationFactor.x = b2Settings.USHRT_MAX / o),
      (this.m_quantizationFactor.y = b2Settings.USHRT_MAX / a);
    var r;
    for (i = 0; i < b2Settings.b2_maxProxies - 1; ++i)
      (r = new b2Proxy()),
        (this.m_proxyPool[i] = r),
        r.SetNext(i + 1),
        (r.timeStamp = 0),
        (r.overlapCount = b2BroadPhase.b2_invalid),
        (r.userData = null);
    (r = new b2Proxy()),
      (this.m_proxyPool[b2Settings.b2_maxProxies - 1] = r),
      r.SetNext(b2Pair.b2_nullProxy),
      (r.timeStamp = 0),
      (r.overlapCount = b2BroadPhase.b2_invalid),
      (r.userData = null),
      (this.m_freeProxy = 0),
      (this.m_timeStamp = 1),
      (this.m_queryResultCount = 0);
  },
  InRange: function (t) {
    var e, i, n, o;
    return (
      (e = t.minVertex.x),
      (i = t.minVertex.y),
      (e -= this.m_worldAABB.maxVertex.x),
      (i -= this.m_worldAABB.maxVertex.y),
      (n = this.m_worldAABB.minVertex.x),
      (o = this.m_worldAABB.minVertex.y),
      (n -= t.maxVertex.x),
      (o -= t.maxVertex.y),
      (e = b2Math.b2Max(e, n)),
      (i = b2Math.b2Max(i, o)),
      b2Math.b2Max(e, i) < 0
    );
  },
  GetProxy: function (t) {
    return t == b2Pair.b2_nullProxy || 0 == this.m_proxyPool[t].IsValid()
      ? null
      : this.m_proxyPool[t];
  },
  CreateProxy: function (t, e) {
    var i,
      n = 0,
      o = this.m_freeProxy;
    (i = this.m_proxyPool[o]),
      (this.m_freeProxy = i.GetNext()),
      (i.overlapCount = 0),
      (i.userData = e);
    var a = 2 * this.m_proxyCount,
      r = new Array(),
      s = new Array();
    this.ComputeBounds(r, s, t);
    for (var l = 0; 2 > l; ++l) {
      var c = this.m_bounds[l],
        h = 0,
        m = 0,
        p = [h],
        u = [m];
      this.Query(p, u, r[l], s[l], c, a, l), (h = p[0]), (m = u[0]);
      var d,
        y,
        b = new Array(),
        _ = 0,
        g = a - m;
      for (_ = 0; g > _; _++)
        (b[_] = new b2Bound()),
          (d = b[_]),
          (y = c[m + _]),
          (d.value = y.value),
          (d.proxyId = y.proxyId),
          (d.stabbingCount = y.stabbingCount);
      g = b.length;
      var f = m + 2;
      for (_ = 0; g > _; _++)
        (y = b[_]),
          (d = c[f + _]),
          (d.value = y.value),
          (d.proxyId = y.proxyId),
          (d.stabbingCount = y.stabbingCount);
      for (b = new Array(), g = m - h, _ = 0; g > _; _++)
        (b[_] = new b2Bound()),
          (d = b[_]),
          (y = c[h + _]),
          (d.value = y.value),
          (d.proxyId = y.proxyId),
          (d.stabbingCount = y.stabbingCount);
      for (g = b.length, f = h + 1, _ = 0; g > _; _++)
        (y = b[_]),
          (d = c[f + _]),
          (d.value = y.value),
          (d.proxyId = y.proxyId),
          (d.stabbingCount = y.stabbingCount);
      for (
        ++m,
          c[h].value = r[l],
          c[h].proxyId = o,
          c[m].value = s[l],
          c[m].proxyId = o,
          c[h].stabbingCount = 0 == h ? 0 : c[h - 1].stabbingCount,
          c[m].stabbingCount = c[m - 1].stabbingCount,
          n = h;
        m > n;
        ++n
      )
        c[n].stabbingCount++;
      for (n = h; a + 2 > n; ++n) {
        var v = this.m_proxyPool[c[n].proxyId];
        c[n].IsLower() ? (v.lowerBounds[l] = n) : (v.upperBounds[l] = n);
      }
    }
    ++this.m_proxyCount;
    for (var x = 0; x < this.m_queryResultCount; ++x)
      this.m_pairManager.AddBufferedPair(o, this.m_queryResults[x]);
    return (
      this.m_pairManager.Commit(),
      (this.m_queryResultCount = 0),
      this.IncrementTimeStamp(),
      o
    );
  },
  DestroyProxy: function (t) {
    for (
      var e = this.m_proxyPool[t], i = 2 * this.m_proxyCount, n = 0;
      2 > n;
      ++n
    ) {
      var o,
        a,
        r = this.m_bounds[n],
        s = e.lowerBounds[n],
        l = e.upperBounds[n],
        c = r[s].value,
        h = r[l].value,
        m = new Array(),
        p = 0,
        u = l - s - 1;
      for (p = 0; u > p; p++)
        (m[p] = new b2Bound()),
          (o = m[p]),
          (a = r[s + 1 + p]),
          (o.value = a.value),
          (o.proxyId = a.proxyId),
          (o.stabbingCount = a.stabbingCount);
      u = m.length;
      var d = s;
      for (p = 0; u > p; p++)
        (a = m[p]),
          (o = r[d + p]),
          (o.value = a.value),
          (o.proxyId = a.proxyId),
          (o.stabbingCount = a.stabbingCount);
      for (m = new Array(), u = i - l - 1, p = 0; u > p; p++)
        (m[p] = new b2Bound()),
          (o = m[p]),
          (a = r[l + 1 + p]),
          (o.value = a.value),
          (o.proxyId = a.proxyId),
          (o.stabbingCount = a.stabbingCount);
      for (u = m.length, d = l - 1, p = 0; u > p; p++)
        (a = m[p]),
          (o = r[d + p]),
          (o.value = a.value),
          (o.proxyId = a.proxyId),
          (o.stabbingCount = a.stabbingCount);
      u = i - 2;
      for (var y = s; u > y; ++y) {
        var b = this.m_proxyPool[r[y].proxyId];
        r[y].IsLower() ? (b.lowerBounds[n] = y) : (b.upperBounds[n] = y);
      }
      u = l - 1;
      for (var _ = s; u > _; ++_) r[_].stabbingCount--;
      this.Query([0], [0], c, h, r, i - 2, n);
    }
    for (var g = 0; g < this.m_queryResultCount; ++g)
      this.m_pairManager.RemoveBufferedPair(t, this.m_queryResults[g]);
    this.m_pairManager.Commit(),
      (this.m_queryResultCount = 0),
      this.IncrementTimeStamp(),
      (e.userData = null),
      (e.overlapCount = b2BroadPhase.b2_invalid),
      (e.lowerBounds[0] = b2BroadPhase.b2_invalid),
      (e.lowerBounds[1] = b2BroadPhase.b2_invalid),
      (e.upperBounds[0] = b2BroadPhase.b2_invalid),
      (e.upperBounds[1] = b2BroadPhase.b2_invalid),
      e.SetNext(this.m_freeProxy),
      (this.m_freeProxy = t),
      --this.m_proxyCount;
  },
  MoveProxy: function (t, e) {
    var i,
      n,
      o,
      a,
      r = 0,
      s = 0,
      l = 0;
    if (
      !(t == b2Pair.b2_nullProxy || b2Settings.b2_maxProxies <= t) &&
      0 != e.IsValid()
    ) {
      var c = 2 * this.m_proxyCount,
        h = this.m_proxyPool[t],
        m = new b2BoundValues();
      this.ComputeBounds(m.lowerValues, m.upperValues, e);
      var p = new b2BoundValues();
      for (r = 0; 2 > r; ++r)
        (p.lowerValues[r] = this.m_bounds[r][h.lowerBounds[r]].value),
          (p.upperValues[r] = this.m_bounds[r][h.upperBounds[r]].value);
      for (r = 0; 2 > r; ++r) {
        var u = this.m_bounds[r],
          d = h.lowerBounds[r],
          y = h.upperBounds[r],
          b = m.lowerValues[r],
          _ = m.upperValues[r],
          g = b - u[d].value,
          f = _ - u[y].value;
        if (((u[d].value = b), (u[y].value = _), 0 > g))
          for (s = d; s > 0 && b < u[s - 1].value; ) {
            (i = u[s]), (n = u[s - 1]);
            var v = n.proxyId,
              x = this.m_proxyPool[n.proxyId];
            n.stabbingCount++,
              1 == n.IsUpper()
                ? (this.TestOverlap(m, x) &&
                    this.m_pairManager.AddBufferedPair(t, v),
                  x.upperBounds[r]++,
                  i.stabbingCount++)
                : (x.lowerBounds[r]++, i.stabbingCount--),
              h.lowerBounds[r]--,
              i.Swap(n),
              --s;
          }
        if (f > 0)
          for (s = y; c - 1 > s && u[s + 1].value <= _; )
            (i = u[s]),
              (o = u[s + 1]),
              (l = o.proxyId),
              (a = this.m_proxyPool[l]),
              o.stabbingCount++,
              1 == o.IsLower()
                ? (this.TestOverlap(m, a) &&
                    this.m_pairManager.AddBufferedPair(t, l),
                  a.lowerBounds[r]--,
                  i.stabbingCount++)
                : (a.upperBounds[r]--, i.stabbingCount--),
              h.upperBounds[r]++,
              i.Swap(o),
              s++;
        if (g > 0)
          for (s = d; c - 1 > s && u[s + 1].value <= b; )
            (i = u[s]),
              (o = u[s + 1]),
              (l = o.proxyId),
              (a = this.m_proxyPool[l]),
              o.stabbingCount--,
              o.IsUpper()
                ? (this.TestOverlap(p, a) &&
                    this.m_pairManager.RemoveBufferedPair(t, l),
                  a.upperBounds[r]--,
                  i.stabbingCount--)
                : (a.lowerBounds[r]--, i.stabbingCount++),
              h.lowerBounds[r]++,
              i.Swap(o),
              s++;
        if (0 > f)
          for (s = y; s > 0 && _ < u[s - 1].value; )
            (i = u[s]),
              (n = u[s - 1]),
              (v = n.proxyId),
              (x = this.m_proxyPool[v]),
              n.stabbingCount--,
              1 == n.IsLower()
                ? (this.TestOverlap(p, x) &&
                    this.m_pairManager.RemoveBufferedPair(t, v),
                  x.lowerBounds[r]++,
                  i.stabbingCount--)
                : (x.upperBounds[r]++, i.stabbingCount++),
              h.upperBounds[r]--,
              i.Swap(n),
              s--;
      }
    }
  },
  Commit: function () {
    this.m_pairManager.Commit();
  },
  QueryAABB: function (t, e, i) {
    var n = new Array(),
      o = new Array();
    this.ComputeBounds(n, o, t);
    var a = 0,
      r = 0,
      s = [a],
      l = [r];
    this.Query(s, l, n[0], o[0], this.m_bounds[0], 2 * this.m_proxyCount, 0),
      this.Query(s, l, n[1], o[1], this.m_bounds[1], 2 * this.m_proxyCount, 1);
    for (var c = 0, h = 0; h < this.m_queryResultCount && i > c; ++h, ++c) {
      var m = this.m_proxyPool[this.m_queryResults[h]];
      e[h] = m.userData;
    }
    return (this.m_queryResultCount = 0), this.IncrementTimeStamp(), c;
  },
  Validate: function () {
    for (var t = 0; 2 > t; ++t)
      for (
        var e = this.m_bounds[t], i = 2 * this.m_proxyCount, n = 0, o = 0;
        i > o;
        ++o
      ) {
        var a = e[o];
        1 == a.IsLower() ? n++ : n--;
      }
  },
  ComputeBounds: function (t, e, i) {
    var n = i.minVertex.x,
      o = i.minVertex.y;
    (n = b2Math.b2Min(n, this.m_worldAABB.maxVertex.x)),
      (o = b2Math.b2Min(o, this.m_worldAABB.maxVertex.y)),
      (n = b2Math.b2Max(n, this.m_worldAABB.minVertex.x)),
      (o = b2Math.b2Max(o, this.m_worldAABB.minVertex.y));
    var a = i.maxVertex.x,
      r = i.maxVertex.y;
    (a = b2Math.b2Min(a, this.m_worldAABB.maxVertex.x)),
      (r = b2Math.b2Min(r, this.m_worldAABB.maxVertex.y)),
      (a = b2Math.b2Max(a, this.m_worldAABB.minVertex.x)),
      (r = b2Math.b2Max(r, this.m_worldAABB.minVertex.y)),
      (t[0] =
        (this.m_quantizationFactor.x * (n - this.m_worldAABB.minVertex.x)) &
        (b2Settings.USHRT_MAX - 1)),
      (e[0] =
        ((this.m_quantizationFactor.x * (a - this.m_worldAABB.minVertex.x)) &
          65535) |
        1),
      (t[1] =
        (this.m_quantizationFactor.y * (o - this.m_worldAABB.minVertex.y)) &
        (b2Settings.USHRT_MAX - 1)),
      (e[1] =
        ((this.m_quantizationFactor.y * (r - this.m_worldAABB.minVertex.y)) &
          65535) |
        1);
  },
  TestOverlapValidate: function (t, e) {
    for (var i = 0; 2 > i; ++i) {
      var n = this.m_bounds[i];
      if (n[t.lowerBounds[i]].value > n[e.upperBounds[i]].value) return !1;
      if (n[t.upperBounds[i]].value < n[e.lowerBounds[i]].value) return !1;
    }
    return !0;
  },
  TestOverlap: function (t, e) {
    for (var i = 0; 2 > i; ++i) {
      var n = this.m_bounds[i];
      if (t.lowerValues[i] > n[e.upperBounds[i]].value) return !1;
      if (t.upperValues[i] < n[e.lowerBounds[i]].value) return !1;
    }
    return !0;
  },
  Query: function (t, e, i, n, o, a, r) {
    for (
      var s = b2BroadPhase.BinarySearch(o, a, i),
        l = b2BroadPhase.BinarySearch(o, a, n),
        c = s;
      l > c;
      ++c
    )
      o[c].IsLower() && this.IncrementOverlapCount(o[c].proxyId);
    if (s > 0)
      for (var h = s - 1, m = o[h].stabbingCount; m; ) {
        if (o[h].IsLower()) {
          var p = this.m_proxyPool[o[h].proxyId];
          s <= p.upperBounds[r] &&
            (this.IncrementOverlapCount(o[h].proxyId), --m);
        }
        --h;
      }
    (t[0] = s), (e[0] = l);
  },
  IncrementOverlapCount: function (t) {
    var e = this.m_proxyPool[t];
    e.timeStamp < this.m_timeStamp
      ? ((e.timeStamp = this.m_timeStamp), (e.overlapCount = 1))
      : ((e.overlapCount = 2),
        (this.m_queryResults[this.m_queryResultCount] = t),
        ++this.m_queryResultCount);
  },
  IncrementTimeStamp: function () {
    if (this.m_timeStamp == b2Settings.USHRT_MAX) {
      for (var t = 0; t < b2Settings.b2_maxProxies; ++t)
        this.m_proxyPool[t].timeStamp = 0;
      this.m_timeStamp = 1;
    } else ++this.m_timeStamp;
  },
  m_pairManager: new b2PairManager(),
  m_proxyPool: new Array(b2Settings.b2_maxPairs),
  m_freeProxy: 0,
  m_bounds: new Array(2 * b2Settings.b2_maxProxies),
  m_queryResults: new Array(b2Settings.b2_maxProxies),
  m_queryResultCount: 0,
  m_worldAABB: null,
  m_quantizationFactor: new b2Vec2(),
  m_proxyCount: 0,
  m_timeStamp: 0,
}),
  (b2BroadPhase.s_validate = !1),
  (b2BroadPhase.b2_invalid = b2Settings.USHRT_MAX),
  (b2BroadPhase.b2_nullEdge = b2Settings.USHRT_MAX),
  (b2BroadPhase.BinarySearch = function (t, e, i) {
    for (var n = 0, o = e - 1; o >= n; ) {
      var a = Math.floor((n + o) / 2);
      if (t[a].value > i) o = a - 1;
      else {
        if (!(t[a].value < i)) return a;
        n = a + 1;
      }
    }
    return n;
  });
var b2Collision = Class.create();
(b2Collision.prototype = { initialize: function () {} }),
  (b2Collision.b2_nullFeature = 255),
  (b2Collision.ClipSegmentToLine = function (t, e, i, n) {
    var o = 0,
      a = e[0].v,
      r = e[1].v,
      s = b2Math.b2Dot(i, e[0].v) - n,
      l = b2Math.b2Dot(i, e[1].v) - n;
    if ((0 >= s && (t[o++] = e[0]), 0 >= l && (t[o++] = e[1]), 0 > s * l)) {
      var c = s / (s - l),
        h = t[o].v;
      (h.x = a.x + c * (r.x - a.x)),
        (h.y = a.y + c * (r.y - a.y)),
        (t[o].id = s > 0 ? e[0].id : e[1].id),
        ++o;
    }
    return o;
  }),
  (b2Collision.EdgeSeparation = function (t, e, i) {
    var n = t.m_vertices,
      o = i.m_vertexCount,
      a = i.m_vertices,
      r = t.m_normals[e].x,
      s = t.m_normals[e].y,
      l = r,
      c = t.m_R;
    (r = c.col1.x * l + c.col2.x * s), (s = c.col1.y * l + c.col2.y * s);
    var h = r,
      m = s;
    (c = i.m_R),
      (l = h * c.col1.x + m * c.col1.y),
      (m = h * c.col2.x + m * c.col2.y),
      (h = l);
    for (var p = 0, u = Number.MAX_VALUE, d = 0; o > d; ++d) {
      var y = a[d],
        b = y.x * h + y.y * m;
      u > b && ((u = b), (p = d));
    }
    c = t.m_R;
    var _ = t.m_position.x + (c.col1.x * n[e].x + c.col2.x * n[e].y),
      g = t.m_position.y + (c.col1.y * n[e].x + c.col2.y * n[e].y);
    c = i.m_R;
    var f = i.m_position.x + (c.col1.x * a[p].x + c.col2.x * a[p].y),
      v = i.m_position.y + (c.col1.y * a[p].x + c.col2.y * a[p].y);
    (f -= _), (v -= g);
    var x = f * r + v * s;
    return x;
  }),
  (b2Collision.FindMaxSeparation = function (t, e, i, n) {
    for (
      var o = e.m_vertexCount,
        a = i.m_position.x - e.m_position.x,
        r = i.m_position.y - e.m_position.y,
        s = a * e.m_R.col1.x + r * e.m_R.col1.y,
        l = a * e.m_R.col2.x + r * e.m_R.col2.y,
        c = 0,
        h = -Number.MAX_VALUE,
        m = 0;
      o > m;
      ++m
    ) {
      var p = e.m_normals[m].x * s + e.m_normals[m].y * l;
      p > h && ((h = p), (c = m));
    }
    var u = b2Collision.EdgeSeparation(e, c, i);
    if (u > 0 && 0 == n) return u;
    var d = c - 1 >= 0 ? c - 1 : o - 1,
      y = b2Collision.EdgeSeparation(e, d, i);
    if (y > 0 && 0 == n) return y;
    var b = o > c + 1 ? c + 1 : 0,
      _ = b2Collision.EdgeSeparation(e, b, i);
    if (_ > 0 && 0 == n) return _;
    var g,
      f = 0,
      v = 0;
    if (y > u && y > _) (v = -1), (f = d), (g = y);
    else {
      if (!(_ > u)) return (t[0] = c), u;
      (v = 1), (f = b), (g = _);
    }
    for (;;) {
      if (
        ((c = -1 == v ? (f - 1 >= 0 ? f - 1 : o - 1) : o > f + 1 ? f + 1 : 0),
        (u = b2Collision.EdgeSeparation(e, c, i)),
        u > 0 && 0 == n)
      )
        return u;
      if (!(u > g)) break;
      (f = c), (g = u);
    }
    return (t[0] = f), g;
  }),
  (b2Collision.FindIncidentEdge = function (t, e, i, n) {
    var o = e.m_vertexCount,
      a = e.m_vertices,
      r = n.m_vertexCount,
      s = n.m_vertices,
      l = i,
      c = i + 1 == o ? 0 : i + 1,
      h = a[c],
      m = h.x,
      p = h.y;
    (h = a[l]), (m -= h.x), (p -= h.y);
    var u = m;
    (m = p), (p = -u);
    var d = 1 / Math.sqrt(m * m + p * p);
    (m *= d), (p *= d);
    var y = m,
      b = p;
    u = y;
    var _ = e.m_R;
    (y = _.col1.x * u + _.col2.x * b), (b = _.col1.y * u + _.col2.y * b);
    var g = y,
      f = b;
    (_ = n.m_R),
      (u = g * _.col1.x + f * _.col1.y),
      (f = g * _.col2.x + f * _.col2.y),
      (g = u);
    for (var v = 0, x = 0, S = Number.MAX_VALUE, w = 0; r > w; ++w) {
      var C = w,
        A = r > w + 1 ? w + 1 : 0;
      h = s[A];
      var B = h.x,
        M = h.y;
      (h = s[C]),
        (B -= h.x),
        (M -= h.y),
        (u = B),
        (B = M),
        (M = -u),
        (d = 1 / Math.sqrt(B * B + M * M)),
        (B *= d),
        (M *= d);
      var I = B * g + M * f;
      S > I && ((S = I), (v = C), (x = A));
    }
    var T;
    (T = t[0]),
      (h = T.v),
      h.SetV(s[v]),
      h.MulM(n.m_R),
      h.Add(n.m_position),
      (T.id.features.referenceFace = i),
      (T.id.features.incidentEdge = v),
      (T.id.features.incidentVertex = v),
      (T = t[1]),
      (h = T.v),
      h.SetV(s[x]),
      h.MulM(n.m_R),
      h.Add(n.m_position),
      (T.id.features.referenceFace = i),
      (T.id.features.incidentEdge = v),
      (T.id.features.incidentVertex = x);
  }),
  (b2Collision.b2CollidePolyTempVec = new b2Vec2()),
  (b2Collision.b2CollidePoly = function (t, e, i, n) {
    t.pointCount = 0;
    var o = 0,
      a = [o],
      r = b2Collision.FindMaxSeparation(a, e, i, n);
    if (((o = a[0]), !(r > 0 && 0 == n))) {
      var s = 0,
        l = [s],
        c = b2Collision.FindMaxSeparation(l, i, e, n);
      if (((s = l[0]), !(c > 0 && 0 == n))) {
        var h,
          m,
          p = 0,
          u = 0,
          d = 0.98,
          y = 0.001;
        c > d * r + y
          ? ((h = i), (m = e), (p = s), (u = 1))
          : ((h = e), (m = i), (p = o), (u = 0));
        var b = [new ClipVertex(), new ClipVertex()];
        b2Collision.FindIncidentEdge(b, h, p, m);
        var _ = h.m_vertexCount,
          g = h.m_vertices,
          f = g[p],
          v = _ > p + 1 ? g[p + 1] : g[0],
          x = (v.x - f.x, v.y - f.y, v.x - f.x),
          S = v.y - f.y,
          w = x,
          C = h.m_R;
        (x = C.col1.x * w + C.col2.x * S), (S = C.col1.y * w + C.col2.y * S);
        var A = 1 / Math.sqrt(x * x + S * S);
        (x *= A), (S *= A);
        var B = x,
          M = S;
        (w = B), (B = M), (M = -w);
        var I = f.x,
          T = f.y;
        (w = I),
          (C = h.m_R),
          (I = C.col1.x * w + C.col2.x * T),
          (T = C.col1.y * w + C.col2.y * T),
          (I += h.m_position.x),
          (T += h.m_position.y);
        var O = v.x,
          P = v.y;
        (w = O),
          (C = h.m_R),
          (O = C.col1.x * w + C.col2.x * P),
          (P = C.col1.y * w + C.col2.y * P),
          (O += h.m_position.x),
          (P += h.m_position.y);
        var E = B * I + M * T,
          k = -(x * I + S * T),
          L = x * O + S * P,
          V = [new ClipVertex(), new ClipVertex()],
          F = [new ClipVertex(), new ClipVertex()],
          j = 0;
        if (
          (b2Collision.b2CollidePolyTempVec.Set(-x, -S),
          (j = b2Collision.ClipSegmentToLine(
            V,
            b,
            b2Collision.b2CollidePolyTempVec,
            k
          )),
          !(
            2 > j ||
            (b2Collision.b2CollidePolyTempVec.Set(x, S),
            (j = b2Collision.ClipSegmentToLine(
              F,
              V,
              b2Collision.b2CollidePolyTempVec,
              L
            )),
            2 > j)
          ))
        ) {
          u ? t.normal.Set(-B, -M) : t.normal.Set(B, M);
          for (var U = 0, D = 0; D < b2Settings.b2_maxManifoldPoints; ++D) {
            var R = F[D].v,
              N = B * R.x + M * R.y - E;
            if (0 >= N || 1 == n) {
              var G = t.points[U];
              (G.separation = N),
                G.position.SetV(F[D].v),
                G.id.Set(F[D].id),
                (G.id.features.flip = u),
                ++U;
            }
          }
          t.pointCount = U;
        }
      }
    }
  }),
  (b2Collision.b2CollideCircle = function (t, e, i, n) {
    t.pointCount = 0;
    var o = i.m_position.x - e.m_position.x,
      a = i.m_position.y - e.m_position.y,
      r = o * o + a * a,
      s = e.m_radius + i.m_radius;
    if (!(r > s * s && 0 == n)) {
      var l;
      if (r < Number.MIN_VALUE) (l = -s), t.normal.Set(0, 1);
      else {
        var c = Math.sqrt(r);
        l = c - s;
        var h = 1 / c;
        (t.normal.x = h * o), (t.normal.y = h * a);
      }
      t.pointCount = 1;
      var m = t.points[0];
      m.id.set_key(0),
        (m.separation = l),
        (m.position.x = i.m_position.x - i.m_radius * t.normal.x),
        (m.position.y = i.m_position.y - i.m_radius * t.normal.y);
    }
  }),
  (b2Collision.b2CollidePolyAndCircle = function (t, e, i) {
    t.pointCount = 0;
    var n,
      o,
      a,
      r = i.m_position.x - e.m_position.x,
      s = i.m_position.y - e.m_position.y,
      l = e.m_R,
      c = r * l.col1.x + s * l.col1.y;
    (s = r * l.col2.x + s * l.col2.y), (r = c);
    for (
      var h, m = 0, p = -Number.MAX_VALUE, u = i.m_radius, d = 0;
      d < e.m_vertexCount;
      ++d
    ) {
      var y =
        e.m_normals[d].x * (r - e.m_vertices[d].x) +
        e.m_normals[d].y * (s - e.m_vertices[d].y);
      if (y > u) return;
      y > p && ((p = y), (m = d));
    }
    if (p < Number.MIN_VALUE) {
      t.pointCount = 1;
      var b = e.m_normals[m];
      return (
        (t.normal.x = l.col1.x * b.x + l.col2.x * b.y),
        (t.normal.y = l.col1.y * b.x + l.col2.y * b.y),
        (n = t.points[0]),
        (n.id.features.incidentEdge = m),
        (n.id.features.incidentVertex = b2Collision.b2_nullFeature),
        (n.id.features.referenceFace = b2Collision.b2_nullFeature),
        (n.id.features.flip = 0),
        (n.position.x = i.m_position.x - u * t.normal.x),
        (n.position.y = i.m_position.y - u * t.normal.y),
        void (n.separation = p - u)
      );
    }
    var _ = m,
      g = _ + 1 < e.m_vertexCount ? _ + 1 : 0,
      f = e.m_vertices[g].x - e.m_vertices[_].x,
      v = e.m_vertices[g].y - e.m_vertices[_].y,
      x = Math.sqrt(f * f + v * v);
    if (((f /= x), (v /= x), x < Number.MIN_VALUE)) {
      if (
        ((o = r - e.m_vertices[_].x),
        (a = s - e.m_vertices[_].y),
        (h = Math.sqrt(o * o + a * a)),
        (o /= h),
        (a /= h),
        h > u)
      )
        return;
      return (
        (t.pointCount = 1),
        t.normal.Set(l.col1.x * o + l.col2.x * a, l.col1.y * o + l.col2.y * a),
        (n = t.points[0]),
        (n.id.features.incidentEdge = b2Collision.b2_nullFeature),
        (n.id.features.incidentVertex = _),
        (n.id.features.referenceFace = b2Collision.b2_nullFeature),
        (n.id.features.flip = 0),
        (n.position.x = i.m_position.x - u * t.normal.x),
        (n.position.y = i.m_position.y - u * t.normal.y),
        void (n.separation = h - u)
      );
    }
    var S = (r - e.m_vertices[_].x) * f + (s - e.m_vertices[_].y) * v;
    (n = t.points[0]),
      (n.id.features.incidentEdge = b2Collision.b2_nullFeature),
      (n.id.features.incidentVertex = b2Collision.b2_nullFeature),
      (n.id.features.referenceFace = b2Collision.b2_nullFeature),
      (n.id.features.flip = 0);
    var w, C;
    0 >= S
      ? ((w = e.m_vertices[_].x),
        (C = e.m_vertices[_].y),
        (n.id.features.incidentVertex = _))
      : S >= x
      ? ((w = e.m_vertices[g].x),
        (C = e.m_vertices[g].y),
        (n.id.features.incidentVertex = g))
      : ((w = f * S + e.m_vertices[_].x),
        (C = v * S + e.m_vertices[_].y),
        (n.id.features.incidentEdge = _)),
      (o = r - w),
      (a = s - C),
      (h = Math.sqrt(o * o + a * a)),
      (o /= h),
      (a /= h),
      h > u ||
        ((t.pointCount = 1),
        t.normal.Set(l.col1.x * o + l.col2.x * a, l.col1.y * o + l.col2.y * a),
        (n.position.x = i.m_position.x - u * t.normal.x),
        (n.position.y = i.m_position.y - u * t.normal.y),
        (n.separation = h - u));
  }),
  (b2Collision.b2TestOverlap = function (t, e) {
    var i = e.minVertex,
      n = t.maxVertex,
      o = i.x - n.x,
      a = i.y - n.y;
    (i = t.minVertex), (n = e.maxVertex);
    var r = i.x - n.x,
      s = i.y - n.y;
    return o > 0 || a > 0 ? !1 : r > 0 || s > 0 ? !1 : !0;
  });
var Features = Class.create();
Features.prototype = {
  set_referenceFace: function (t) {
    (this._referenceFace = t),
      (this._m_id._key =
        (4294967040 & this._m_id._key) | (255 & this._referenceFace));
  },
  get_referenceFace: function () {
    return this._referenceFace;
  },
  _referenceFace: 0,
  set_incidentEdge: function (t) {
    (this._incidentEdge = t),
      (this._m_id._key =
        (4294902015 & this._m_id._key) | ((this._incidentEdge << 8) & 65280));
  },
  get_incidentEdge: function () {
    return this._incidentEdge;
  },
  _incidentEdge: 0,
  set_incidentVertex: function (t) {
    (this._incidentVertex = t),
      (this._m_id._key =
        (4278255615 & this._m_id._key) |
        ((this._incidentVertex << 16) & 16711680));
  },
  get_incidentVertex: function () {
    return this._incidentVertex;
  },
  _incidentVertex: 0,
  set_flip: function (t) {
    (this._flip = t),
      (this._m_id._key =
        (16777215 & this._m_id._key) | ((this._flip << 24) & 4278190080));
  },
  get_flip: function () {
    return this._flip;
  },
  _flip: 0,
  _m_id: null,
  initialize: function () {},
};
var b2ContactID = Class.create();
b2ContactID.prototype = {
  initialize: function () {
    (this.features = new Features()), (this.features._m_id = this);
  },
  Set: function (t) {
    this.set_key(t._key);
  },
  Copy: function () {
    var t = new b2ContactID();
    return t.set_key(this._key), t;
  },
  get_key: function () {
    return this._key;
  },
  set_key: function (t) {
    (this._key = t),
      (this.features._referenceFace = 255 & this._key),
      (this.features._incidentEdge = ((65280 & this._key) >> 8) & 255),
      (this.features._incidentVertex = ((16711680 & this._key) >> 16) & 255),
      (this.features._flip = ((4278190080 & this._key) >> 24) & 255);
  },
  features: new Features(),
  _key: 0,
};
var b2ContactPoint = Class.create();
b2ContactPoint.prototype = {
  position: new b2Vec2(),
  separation: null,
  normalImpulse: null,
  tangentImpulse: null,
  id: new b2ContactID(),
  initialize: function () {
    (this.position = new b2Vec2()), (this.id = new b2ContactID());
  },
};
var b2Distance = Class.create();
(b2Distance.prototype = { initialize: function () {} }),
  (b2Distance.ProcessTwo = function (t, e, i, n, o) {
    var a = -o[1].x,
      r = -o[1].y,
      s = o[0].x - o[1].x,
      l = o[0].y - o[1].y,
      c = Math.sqrt(s * s + l * l);
    (s /= c), (l /= c);
    var h = a * s + r * l;
    return 0 >= h || c < Number.MIN_VALUE
      ? (t.SetV(i[1]),
        e.SetV(n[1]),
        i[0].SetV(i[1]),
        n[0].SetV(n[1]),
        o[0].SetV(o[1]),
        1)
      : ((h /= c),
        (t.x = i[1].x + h * (i[0].x - i[1].x)),
        (t.y = i[1].y + h * (i[0].y - i[1].y)),
        (e.x = n[1].x + h * (n[0].x - n[1].x)),
        (e.y = n[1].y + h * (n[0].y - n[1].y)),
        2);
  }),
  (b2Distance.ProcessThree = function (t, e, i, n, o) {
    var a = o[0].x,
      r = o[0].y,
      s = o[1].x,
      l = o[1].y,
      c = o[2].x,
      h = o[2].y,
      m = s - a,
      p = l - r,
      u = c - a,
      d = h - r,
      y = c - s,
      b = h - l,
      _ = -(a * u + r * d),
      g = c * u + h * d,
      f = -(s * y + l * b),
      v = c * y + h * b;
    if (0 >= g && 0 >= v)
      return (
        t.SetV(i[2]),
        e.SetV(n[2]),
        i[0].SetV(i[2]),
        n[0].SetV(n[2]),
        o[0].SetV(o[2]),
        1
      );
    var x = m * d - p * u,
      S = x * (a * l - r * s),
      w = x * (s * h - l * c);
    if (0 >= w && f >= 0 && v >= 0) {
      var C = f / (f + v);
      return (
        (t.x = i[1].x + C * (i[2].x - i[1].x)),
        (t.y = i[1].y + C * (i[2].y - i[1].y)),
        (e.x = n[1].x + C * (n[2].x - n[1].x)),
        (e.y = n[1].y + C * (n[2].y - n[1].y)),
        i[0].SetV(i[2]),
        n[0].SetV(n[2]),
        o[0].SetV(o[2]),
        2
      );
    }
    var A = x * (c * r - h * a);
    if (0 >= A && _ >= 0 && g >= 0) {
      var C = _ / (_ + g);
      return (
        (t.x = i[0].x + C * (i[2].x - i[0].x)),
        (t.y = i[0].y + C * (i[2].y - i[0].y)),
        (e.x = n[0].x + C * (n[2].x - n[0].x)),
        (e.y = n[0].y + C * (n[2].y - n[0].y)),
        i[1].SetV(i[2]),
        n[1].SetV(n[2]),
        o[1].SetV(o[2]),
        2
      );
    }
    var B = w + A + S;
    B = 1 / B;
    var M = w * B,
      I = A * B,
      T = 1 - M - I;
    return (
      (t.x = M * i[0].x + I * i[1].x + T * i[2].x),
      (t.y = M * i[0].y + I * i[1].y + T * i[2].y),
      (e.x = M * n[0].x + I * n[1].x + T * n[2].x),
      (e.y = M * n[0].y + I * n[1].y + T * n[2].y),
      3
    );
  }),
  (b2Distance.InPoinsts = function (t, e, i) {
    for (var n = 0; i > n; ++n) if (t.x == e[n].x && t.y == e[n].y) return !0;
    return !1;
  }),
  (b2Distance.Distance = function (t, e, i, n) {
    var o = new Array(3),
      a = new Array(3),
      r = new Array(3),
      s = 0;
    t.SetV(i.m_position), e.SetV(n.m_position);
    for (var l = 0, c = 20, h = 0; c > h; ++h) {
      var m = e.x - t.x,
        p = e.y - t.y,
        u = i.Support(m, p),
        d = n.Support(-m, -p);
      l = m * m + p * p;
      var y = d.x - u.x,
        b = d.y - u.y;
      if (l - b2Dot(m * y + p * b) <= 0.01 * l)
        return (
          0 == s && (t.SetV(u), e.SetV(d)),
          (b2Distance.g_GJK_Iterations = h),
          Math.sqrt(l)
        );
      switch (s) {
        case 0:
          o[0].SetV(u),
            a[0].SetV(d),
            (r[0] = w),
            t.SetV(o[0]),
            e.SetV(a[0]),
            ++s;
          break;
        case 1:
          o[1].SetV(u),
            a[1].SetV(d),
            (r[1].x = y),
            (r[1].y = b),
            (s = b2Distance.ProcessTwo(t, e, o, a, r));
          break;
        case 2:
          o[2].SetV(u),
            a[2].SetV(d),
            (r[2].x = y),
            (r[2].y = b),
            (s = b2Distance.ProcessThree(t, e, o, a, r));
      }
      if (3 == s) return (b2Distance.g_GJK_Iterations = h), 0;
      for (var _ = -Number.MAX_VALUE, g = 0; s > g; ++g)
        _ = b2Math.b2Max(_, r[g].x * r[g].x + r[g].y * r[g].y);
      if (3 == s || l <= 100 * Number.MIN_VALUE * _)
        return (b2Distance.g_GJK_Iterations = h), Math.sqrt(l);
    }
    return (b2Distance.g_GJK_Iterations = c), Math.sqrt(l);
  }),
  (b2Distance.g_GJK_Iterations = 0);
var b2Manifold = Class.create();
b2Manifold.prototype = {
  initialize: function () {
    this.points = new Array(b2Settings.b2_maxManifoldPoints);
    for (var t = 0; t < b2Settings.b2_maxManifoldPoints; t++)
      this.points[t] = new b2ContactPoint();
    this.normal = new b2Vec2();
  },
  points: null,
  normal: null,
  pointCount: 0,
};
var b2OBB = Class.create();
b2OBB.prototype = {
  R: new b2Mat22(),
  center: new b2Vec2(),
  extents: new b2Vec2(),
  initialize: function () {
    (this.R = new b2Mat22()),
      (this.center = new b2Vec2()),
      (this.extents = new b2Vec2());
  },
};
var b2Proxy = Class.create();
b2Proxy.prototype = {
  GetNext: function () {
    return this.lowerBounds[0];
  },
  SetNext: function (t) {
    this.lowerBounds[0] = t;
  },
  IsValid: function () {
    return this.overlapCount != b2BroadPhase.b2_invalid;
  },
  lowerBounds: [0, 0],
  upperBounds: [0, 0],
  overlapCount: 0,
  timeStamp: 0,
  userData: null,
  initialize: function () {
    (this.lowerBounds = [0, 0]), (this.upperBounds = [0, 0]);
  },
};
var ClipVertex = Class.create();
ClipVertex.prototype = {
  v: new b2Vec2(),
  id: new b2ContactID(),
  initialize: function () {
    (this.v = new b2Vec2()), (this.id = new b2ContactID());
  },
};
var b2Shape = Class.create();
(b2Shape.prototype = {
  TestPoint: function () {
    return !1;
  },
  GetUserData: function () {
    return this.m_userData;
  },
  GetType: function () {
    return this.m_type;
  },
  GetBody: function () {
    return this.m_body;
  },
  GetPosition: function () {
    return this.m_position;
  },
  GetRotationMatrix: function () {
    return this.m_R;
  },
  ResetProxy: function () {},
  GetNext: function () {
    return this.m_next;
  },
  initialize: function (t, e) {
    (this.m_R = new b2Mat22()),
      (this.m_position = new b2Vec2()),
      (this.m_userData = t.userData),
      (this.m_friction = t.friction),
      (this.m_restitution = t.restitution),
      (this.m_body = e),
      (this.m_proxyId = b2Pair.b2_nullProxy),
      (this.m_maxRadius = 0),
      (this.m_categoryBits = t.categoryBits),
      (this.m_maskBits = t.maskBits),
      (this.m_groupIndex = t.groupIndex);
  },
  DestroyProxy: function () {
    this.m_proxyId != b2Pair.b2_nullProxy &&
      (this.m_body.m_world.m_broadPhase.DestroyProxy(this.m_proxyId),
      (this.m_proxyId = b2Pair.b2_nullProxy));
  },
  Synchronize: function () {},
  QuickSync: function () {},
  Support: function () {},
  GetMaxRadius: function () {
    return this.m_maxRadius;
  },
  m_next: null,
  m_R: new b2Mat22(),
  m_position: new b2Vec2(),
  m_type: 0,
  m_userData: null,
  m_body: null,
  m_friction: null,
  m_restitution: null,
  m_maxRadius: null,
  m_proxyId: 0,
  m_categoryBits: 0,
  m_maskBits: 0,
  m_groupIndex: 0,
}),
  (b2Shape.Create = function (t, e, i) {
    switch (t.type) {
      case b2Shape.e_circleShape:
        return new b2CircleShape(t, e, i);
      case b2Shape.e_boxShape:
      case b2Shape.e_polyShape:
        return new b2PolyShape(t, e, i);
    }
    return null;
  }),
  (b2Shape.Destroy = function (t) {
    t.m_proxyId != b2Pair.b2_nullProxy &&
      t.m_body.m_world.m_broadPhase.DestroyProxy(t.m_proxyId);
  }),
  (b2Shape.e_unknownShape = -1),
  (b2Shape.e_circleShape = 0),
  (b2Shape.e_boxShape = 1),
  (b2Shape.e_polyShape = 2),
  (b2Shape.e_meshShape = 3),
  (b2Shape.e_shapeTypeCount = 4),
  (b2Shape.PolyMass = function (t, e, i, n) {
    var o = new b2Vec2();
    o.SetZero();
    for (var a = 0, r = 0, s = new b2Vec2(0, 0), l = 1 / 3, c = 0; i > c; ++c) {
      var h = s,
        m = e[c],
        p = i > c + 1 ? e[c + 1] : e[0],
        u = b2Math.SubtractVV(m, h),
        d = b2Math.SubtractVV(p, h),
        y = b2Math.b2CrossVV(u, d),
        b = 0.5 * y;
      a += b;
      var _ = new b2Vec2();
      _.SetV(h), _.Add(m), _.Add(p), _.Multiply(l * b), o.Add(_);
      var g = h.x,
        f = h.y,
        v = u.x,
        x = u.y,
        S = d.x,
        w = d.y,
        C =
          l * (0.25 * (v * v + S * v + S * S) + (g * v + g * S)) + 0.5 * g * g,
        A =
          l * (0.25 * (x * x + w * x + w * w) + (f * x + f * w)) + 0.5 * f * f;
      r += y * (C + A);
    }
    (t.mass = n * a),
      o.Multiply(1 / a),
      (t.center = o),
      (r = n * (r - a * b2Math.b2Dot(o, o))),
      (t.I = r);
  }),
  (b2Shape.PolyCentroid = function (t, e, i) {
    for (var n = 0, o = 0, a = 0, r = 0, s = 0, l = 1 / 3, c = 0; e > c; ++c) {
      var h = r,
        m = s,
        p = t[c].x,
        u = t[c].y,
        d = e > c + 1 ? t[c + 1].x : t[0].x,
        y = e > c + 1 ? t[c + 1].y : t[0].y,
        b = p - h,
        _ = u - m,
        g = d - h,
        f = y - m,
        v = b * f - _ * g,
        x = 0.5 * v;
      (a += x), (n += x * l * (h + p + d)), (o += x * l * (m + u + y));
    }
    (n *= 1 / a), (o *= 1 / a), i.Set(n, o);
  });
var b2ShapeDef = Class.create();
b2ShapeDef.prototype = {
  initialize: function () {
    (this.type = b2Shape.e_unknownShape),
      (this.userData = null),
      (this.localPosition = new b2Vec2(0, 0)),
      (this.localRotation = 0),
      (this.friction = 0.2),
      (this.restitution = 0),
      (this.density = 0),
      (this.categoryBits = 1),
      (this.maskBits = 65535),
      (this.groupIndex = 0);
  },
  ComputeMass: function (t) {
    switch (
      ((t.center = new b2Vec2(0, 0)),
      0 == this.density && ((t.mass = 0), t.center.Set(0, 0), (t.I = 0)),
      this.type)
    ) {
      case b2Shape.e_circleShape:
        var e = this;
        (t.mass = this.density * b2Settings.b2_pi * e.radius * e.radius),
          t.center.Set(0, 0),
          (t.I = 0.5 * t.mass * e.radius * e.radius);
        break;
      case b2Shape.e_boxShape:
        var i = this;
        (t.mass = 4 * this.density * i.extents.x * i.extents.y),
          t.center.Set(0, 0),
          (t.I = (t.mass / 3) * b2Math.b2Dot(i.extents, i.extents));
        break;
      case b2Shape.e_polyShape:
        var n = this;
        b2Shape.PolyMass(t, n.vertices, n.vertexCount, this.density);
        break;
      default:
        (t.mass = 0), t.center.Set(0, 0), (t.I = 0);
    }
  },
  type: 0,
  userData: null,
  localPosition: null,
  localRotation: null,
  friction: null,
  restitution: null,
  density: null,
  categoryBits: 0,
  maskBits: 0,
  groupIndex: 0,
};
var b2BoxDef = Class.create();
Object.extend(b2BoxDef.prototype, b2ShapeDef.prototype),
  Object.extend(b2BoxDef.prototype, {
    initialize: function () {
      (this.type = b2Shape.e_unknownShape),
        (this.userData = null),
        (this.localPosition = new b2Vec2(0, 0)),
        (this.localRotation = 0),
        (this.friction = 0.2),
        (this.restitution = 0),
        (this.density = 0),
        (this.categoryBits = 1),
        (this.maskBits = 65535),
        (this.groupIndex = 0),
        (this.type = b2Shape.e_boxShape),
        (this.extents = new b2Vec2(1, 1));
    },
    extents: null,
  });
var b2CircleDef = Class.create();
Object.extend(b2CircleDef.prototype, b2ShapeDef.prototype),
  Object.extend(b2CircleDef.prototype, {
    initialize: function () {
      (this.type = b2Shape.e_unknownShape),
        (this.userData = null),
        (this.localPosition = new b2Vec2(0, 0)),
        (this.localRotation = 0),
        (this.friction = 0.2),
        (this.restitution = 0),
        (this.density = 0),
        (this.categoryBits = 1),
        (this.maskBits = 65535),
        (this.groupIndex = 0),
        (this.type = b2Shape.e_circleShape),
        (this.radius = 1);
    },
    radius: null,
  });
var b2CircleShape = Class.create();
Object.extend(b2CircleShape.prototype, b2Shape.prototype),
  Object.extend(b2CircleShape.prototype, {
    TestPoint: function (t) {
      var e = new b2Vec2();
      return (
        e.SetV(t),
        e.Subtract(this.m_position),
        b2Math.b2Dot(e, e) <= this.m_radius * this.m_radius
      );
    },
    initialize: function (t, e, i) {
      (this.m_R = new b2Mat22()),
        (this.m_position = new b2Vec2()),
        (this.m_userData = t.userData),
        (this.m_friction = t.friction),
        (this.m_restitution = t.restitution),
        (this.m_body = e),
        (this.m_proxyId = b2Pair.b2_nullProxy),
        (this.m_maxRadius = 0),
        (this.m_categoryBits = t.categoryBits),
        (this.m_maskBits = t.maskBits),
        (this.m_groupIndex = t.groupIndex),
        (this.m_localPosition = new b2Vec2());
      var n = t;
      this.m_localPosition.Set(
        t.localPosition.x - i.x,
        t.localPosition.y - i.y
      ),
        (this.m_type = b2Shape.e_circleShape),
        (this.m_radius = n.radius),
        this.m_R.SetM(this.m_body.m_R);
      var o =
          this.m_R.col1.x * this.m_localPosition.x +
          this.m_R.col2.x * this.m_localPosition.y,
        a =
          this.m_R.col1.y * this.m_localPosition.x +
          this.m_R.col2.y * this.m_localPosition.y;
      (this.m_position.x = this.m_body.m_position.x + o),
        (this.m_position.y = this.m_body.m_position.y + a),
        (this.m_maxRadius = Math.sqrt(o * o + a * a) + this.m_radius);
      var r = new b2AABB();
      r.minVertex.Set(
        this.m_position.x - this.m_radius,
        this.m_position.y - this.m_radius
      ),
        r.maxVertex.Set(
          this.m_position.x + this.m_radius,
          this.m_position.y + this.m_radius
        );
      var s = this.m_body.m_world.m_broadPhase;
      (this.m_proxyId = s.InRange(r)
        ? s.CreateProxy(r, this)
        : b2Pair.b2_nullProxy),
        this.m_proxyId == b2Pair.b2_nullProxy && this.m_body.Freeze();
    },
    Synchronize: function (t, e, i, n) {
      if (
        (this.m_R.SetM(n),
        (this.m_position.x =
          n.col1.x * this.m_localPosition.x +
          n.col2.x * this.m_localPosition.y +
          i.x),
        (this.m_position.y =
          n.col1.y * this.m_localPosition.x +
          n.col2.y * this.m_localPosition.y +
          i.y),
        this.m_proxyId != b2Pair.b2_nullProxy)
      ) {
        var o =
            t.x +
            (e.col1.x * this.m_localPosition.x +
              e.col2.x * this.m_localPosition.y),
          a =
            t.y +
            (e.col1.y * this.m_localPosition.x +
              e.col2.y * this.m_localPosition.y),
          r = Math.min(o, this.m_position.x),
          s = Math.min(a, this.m_position.y),
          l = Math.max(o, this.m_position.x),
          c = Math.max(a, this.m_position.y),
          h = new b2AABB();
        h.minVertex.Set(r - this.m_radius, s - this.m_radius),
          h.maxVertex.Set(l + this.m_radius, c + this.m_radius);
        var m = this.m_body.m_world.m_broadPhase;
        m.InRange(h) ? m.MoveProxy(this.m_proxyId, h) : this.m_body.Freeze();
      }
    },
    QuickSync: function (t, e) {
      this.m_R.SetM(e),
        (this.m_position.x =
          e.col1.x * this.m_localPosition.x +
          e.col2.x * this.m_localPosition.y +
          t.x),
        (this.m_position.y =
          e.col1.y * this.m_localPosition.x +
          e.col2.y * this.m_localPosition.y +
          t.y);
    },
    ResetProxy: function (t) {
      if (this.m_proxyId != b2Pair.b2_nullProxy) {
        var e = t.GetProxy(this.m_proxyId);
        t.DestroyProxy(this.m_proxyId), (e = null);
        var i = new b2AABB();
        i.minVertex.Set(
          this.m_position.x - this.m_radius,
          this.m_position.y - this.m_radius
        ),
          i.maxVertex.Set(
            this.m_position.x + this.m_radius,
            this.m_position.y + this.m_radius
          ),
          (this.m_proxyId = t.InRange(i)
            ? t.CreateProxy(i, this)
            : b2Pair.b2_nullProxy),
          this.m_proxyId == b2Pair.b2_nullProxy && this.m_body.Freeze();
      }
    },
    Support: function (t, e, i) {
      var n = Math.sqrt(t * t + e * e);
      (t /= n),
        (e /= n),
        i.Set(
          this.m_position.x + this.m_radius * t,
          this.m_position.y + this.m_radius * e
        );
    },
    m_localPosition: new b2Vec2(),
    m_radius: null,
  });
var b2MassData = Class.create();
b2MassData.prototype = {
  mass: 0,
  center: new b2Vec2(0, 0),
  I: 0,
  initialize: function () {
    this.center = new b2Vec2(0, 0);
  },
};
var b2PolyDef = Class.create();
Object.extend(b2PolyDef.prototype, b2ShapeDef.prototype),
  Object.extend(b2PolyDef.prototype, {
    initialize: function () {
      (this.type = b2Shape.e_unknownShape),
        (this.userData = null),
        (this.localPosition = new b2Vec2(0, 0)),
        (this.localRotation = 0),
        (this.friction = 0.2),
        (this.restitution = 0),
        (this.density = 0),
        (this.categoryBits = 1),
        (this.maskBits = 65535),
        (this.groupIndex = 0),
        (this.vertices = new Array(b2Settings.b2_maxPolyVertices)),
        (this.type = b2Shape.e_polyShape),
        (this.vertexCount = 0);
      for (var t = 0; t < b2Settings.b2_maxPolyVertices; t++)
        this.vertices[t] = new b2Vec2();
    },
    vertices: new Array(b2Settings.b2_maxPolyVertices),
    vertexCount: 0,
  });
var b2PolyShape = Class.create();
Object.extend(b2PolyShape.prototype, b2Shape.prototype),
  Object.extend(b2PolyShape.prototype, {
    TestPoint: function (t) {
      var e = new b2Vec2();
      e.SetV(t), e.Subtract(this.m_position), e.MulTM(this.m_R);
      for (var i = 0; i < this.m_vertexCount; ++i) {
        var n = new b2Vec2();
        n.SetV(e), n.Subtract(this.m_vertices[i]);
        var o = b2Math.b2Dot(this.m_normals[i], n);
        if (o > 0) return !1;
      }
      return !0;
    },
    initialize: function (t, e, i) {
      (this.m_R = new b2Mat22()),
        (this.m_position = new b2Vec2()),
        (this.m_userData = t.userData),
        (this.m_friction = t.friction),
        (this.m_restitution = t.restitution),
        (this.m_body = e),
        (this.m_proxyId = b2Pair.b2_nullProxy),
        (this.m_maxRadius = 0),
        (this.m_categoryBits = t.categoryBits),
        (this.m_maskBits = t.maskBits),
        (this.m_groupIndex = t.groupIndex),
        (this.syncAABB = new b2AABB()),
        (this.syncMat = new b2Mat22()),
        (this.m_localCentroid = new b2Vec2()),
        (this.m_localOBB = new b2OBB());
      var n,
        o,
        a,
        r = 0,
        s = new b2AABB();
      (this.m_vertices = new Array(b2Settings.b2_maxPolyVertices)),
        (this.m_coreVertices = new Array(b2Settings.b2_maxPolyVertices)),
        (this.m_normals = new Array(b2Settings.b2_maxPolyVertices)),
        (this.m_type = b2Shape.e_polyShape);
      var l = new b2Mat22(t.localRotation);
      if (t.type == b2Shape.e_boxShape) {
        (this.m_localCentroid.x = t.localPosition.x - i.x),
          (this.m_localCentroid.y = t.localPosition.y - i.y);
        var c = t;
        (this.m_vertexCount = 4), (n = c.extents.x), (o = c.extents.y);
        var h = Math.max(0, n - 2 * b2Settings.b2_linearSlop),
          m = Math.max(0, o - 2 * b2Settings.b2_linearSlop);
        (a = this.m_vertices[0] = new b2Vec2()),
          (a.x = l.col1.x * n + l.col2.x * o),
          (a.y = l.col1.y * n + l.col2.y * o),
          (a = this.m_vertices[1] = new b2Vec2()),
          (a.x = l.col1.x * -n + l.col2.x * o),
          (a.y = l.col1.y * -n + l.col2.y * o),
          (a = this.m_vertices[2] = new b2Vec2()),
          (a.x = l.col1.x * -n + l.col2.x * -o),
          (a.y = l.col1.y * -n + l.col2.y * -o),
          (a = this.m_vertices[3] = new b2Vec2()),
          (a.x = l.col1.x * n + l.col2.x * -o),
          (a.y = l.col1.y * n + l.col2.y * -o),
          (a = this.m_coreVertices[0] = new b2Vec2()),
          (a.x = l.col1.x * h + l.col2.x * m),
          (a.y = l.col1.y * h + l.col2.y * m),
          (a = this.m_coreVertices[1] = new b2Vec2()),
          (a.x = l.col1.x * -h + l.col2.x * m),
          (a.y = l.col1.y * -h + l.col2.y * m),
          (a = this.m_coreVertices[2] = new b2Vec2()),
          (a.x = l.col1.x * -h + l.col2.x * -m),
          (a.y = l.col1.y * -h + l.col2.y * -m),
          (a = this.m_coreVertices[3] = new b2Vec2()),
          (a.x = l.col1.x * h + l.col2.x * -m),
          (a.y = l.col1.y * h + l.col2.y * -m);
      } else {
        var p = t;
        (this.m_vertexCount = p.vertexCount),
          b2Shape.PolyCentroid(p.vertices, p.vertexCount, b2PolyShape.tempVec);
        var u = b2PolyShape.tempVec.x,
          d = b2PolyShape.tempVec.y;
        for (
          this.m_localCentroid.x =
            t.localPosition.x + (l.col1.x * u + l.col2.x * d) - i.x,
            this.m_localCentroid.y =
              t.localPosition.y + (l.col1.y * u + l.col2.y * d) - i.y,
            r = 0;
          r < this.m_vertexCount;
          ++r
        ) {
          (this.m_vertices[r] = new b2Vec2()),
            (this.m_coreVertices[r] = new b2Vec2()),
            (n = p.vertices[r].x - u),
            (o = p.vertices[r].y - d),
            (this.m_vertices[r].x = l.col1.x * n + l.col2.x * o),
            (this.m_vertices[r].y = l.col1.y * n + l.col2.y * o);
          var y = this.m_vertices[r].x,
            b = this.m_vertices[r].y,
            _ = Math.sqrt(y * y + b * b);
          _ > Number.MIN_VALUE && ((y *= 1 / _), (b *= 1 / _)),
            (this.m_coreVertices[r].x =
              this.m_vertices[r].x - 2 * b2Settings.b2_linearSlop * y),
            (this.m_coreVertices[r].y =
              this.m_vertices[r].y - 2 * b2Settings.b2_linearSlop * b);
        }
      }
      var g = Number.MAX_VALUE,
        f = Number.MAX_VALUE,
        v = -Number.MAX_VALUE,
        x = -Number.MAX_VALUE;
      for (this.m_maxRadius = 0, r = 0; r < this.m_vertexCount; ++r) {
        var S = this.m_vertices[r];
        (g = Math.min(g, S.x)),
          (f = Math.min(f, S.y)),
          (v = Math.max(v, S.x)),
          (x = Math.max(x, S.y)),
          (this.m_maxRadius = Math.max(this.m_maxRadius, S.Length()));
      }
      this.m_localOBB.R.SetIdentity(),
        this.m_localOBB.center.Set(0.5 * (g + v), 0.5 * (f + x)),
        this.m_localOBB.extents.Set(0.5 * (v - g), 0.5 * (x - f));
      var w = 0,
        C = 0;
      for (r = 0; r < this.m_vertexCount; ++r)
        (this.m_normals[r] = new b2Vec2()),
          (w = r),
          (C = r + 1 < this.m_vertexCount ? r + 1 : 0),
          (this.m_normals[r].x = this.m_vertices[C].y - this.m_vertices[w].y),
          (this.m_normals[r].y = -(
            this.m_vertices[C].x - this.m_vertices[w].x
          )),
          this.m_normals[r].Normalize();
      for (r = 0; r < this.m_vertexCount; ++r)
        (w = r), (C = r + 1 < this.m_vertexCount ? r + 1 : 0);
      this.m_R.SetM(this.m_body.m_R),
        (this.m_position.x =
          this.m_body.m_position.x +
          (this.m_R.col1.x * this.m_localCentroid.x +
            this.m_R.col2.x * this.m_localCentroid.y)),
        (this.m_position.y =
          this.m_body.m_position.y +
          (this.m_R.col1.y * this.m_localCentroid.x +
            this.m_R.col2.y * this.m_localCentroid.y)),
        (b2PolyShape.tAbsR.col1.x =
          this.m_R.col1.x * this.m_localOBB.R.col1.x +
          this.m_R.col2.x * this.m_localOBB.R.col1.y),
        (b2PolyShape.tAbsR.col1.y =
          this.m_R.col1.y * this.m_localOBB.R.col1.x +
          this.m_R.col2.y * this.m_localOBB.R.col1.y),
        (b2PolyShape.tAbsR.col2.x =
          this.m_R.col1.x * this.m_localOBB.R.col2.x +
          this.m_R.col2.x * this.m_localOBB.R.col2.y),
        (b2PolyShape.tAbsR.col2.y =
          this.m_R.col1.y * this.m_localOBB.R.col2.x +
          this.m_R.col2.y * this.m_localOBB.R.col2.y),
        b2PolyShape.tAbsR.Abs(),
        (n =
          b2PolyShape.tAbsR.col1.x * this.m_localOBB.extents.x +
          b2PolyShape.tAbsR.col2.x * this.m_localOBB.extents.y),
        (o =
          b2PolyShape.tAbsR.col1.y * this.m_localOBB.extents.x +
          b2PolyShape.tAbsR.col2.y * this.m_localOBB.extents.y);
      var A =
          this.m_position.x +
          (this.m_R.col1.x * this.m_localOBB.center.x +
            this.m_R.col2.x * this.m_localOBB.center.y),
        B =
          this.m_position.y +
          (this.m_R.col1.y * this.m_localOBB.center.x +
            this.m_R.col2.y * this.m_localOBB.center.y);
      (s.minVertex.x = A - n),
        (s.minVertex.y = B - o),
        (s.maxVertex.x = A + n),
        (s.maxVertex.y = B + o);
      var M = this.m_body.m_world.m_broadPhase;
      (this.m_proxyId = M.InRange(s)
        ? M.CreateProxy(s, this)
        : b2Pair.b2_nullProxy),
        this.m_proxyId == b2Pair.b2_nullProxy && this.m_body.Freeze();
    },
    syncAABB: new b2AABB(),
    syncMat: new b2Mat22(),
    Synchronize: function (t, e, i, n) {
      if (
        (this.m_R.SetM(n),
        (this.m_position.x =
          this.m_body.m_position.x +
          (n.col1.x * this.m_localCentroid.x +
            n.col2.x * this.m_localCentroid.y)),
        (this.m_position.y =
          this.m_body.m_position.y +
          (n.col1.y * this.m_localCentroid.x +
            n.col2.y * this.m_localCentroid.y)),
        this.m_proxyId != b2Pair.b2_nullProxy)
      ) {
        var o,
          a,
          r = e.col1,
          s = e.col2,
          l = this.m_localOBB.R.col1,
          c = this.m_localOBB.R.col2;
        (this.syncMat.col1.x = r.x * l.x + s.x * l.y),
          (this.syncMat.col1.y = r.y * l.x + s.y * l.y),
          (this.syncMat.col2.x = r.x * c.x + s.x * c.y),
          (this.syncMat.col2.y = r.y * c.x + s.y * c.y),
          this.syncMat.Abs(),
          (o = this.m_localCentroid.x + this.m_localOBB.center.x),
          (a = this.m_localCentroid.y + this.m_localOBB.center.y);
        var h = t.x + (e.col1.x * o + e.col2.x * a),
          m = t.y + (e.col1.y * o + e.col2.y * a);
        (o =
          this.syncMat.col1.x * this.m_localOBB.extents.x +
          this.syncMat.col2.x * this.m_localOBB.extents.y),
          (a =
            this.syncMat.col1.y * this.m_localOBB.extents.x +
            this.syncMat.col2.y * this.m_localOBB.extents.y),
          (this.syncAABB.minVertex.x = h - o),
          (this.syncAABB.minVertex.y = m - a),
          (this.syncAABB.maxVertex.x = h + o),
          (this.syncAABB.maxVertex.y = m + a),
          (r = n.col1),
          (s = n.col2),
          (l = this.m_localOBB.R.col1),
          (c = this.m_localOBB.R.col2),
          (this.syncMat.col1.x = r.x * l.x + s.x * l.y),
          (this.syncMat.col1.y = r.y * l.x + s.y * l.y),
          (this.syncMat.col2.x = r.x * c.x + s.x * c.y),
          (this.syncMat.col2.y = r.y * c.x + s.y * c.y),
          this.syncMat.Abs(),
          (o = this.m_localCentroid.x + this.m_localOBB.center.x),
          (a = this.m_localCentroid.y + this.m_localOBB.center.y),
          (h = i.x + (n.col1.x * o + n.col2.x * a)),
          (m = i.y + (n.col1.y * o + n.col2.y * a)),
          (o =
            this.syncMat.col1.x * this.m_localOBB.extents.x +
            this.syncMat.col2.x * this.m_localOBB.extents.y),
          (a =
            this.syncMat.col1.y * this.m_localOBB.extents.x +
            this.syncMat.col2.y * this.m_localOBB.extents.y),
          (this.syncAABB.minVertex.x = Math.min(
            this.syncAABB.minVertex.x,
            h - o
          )),
          (this.syncAABB.minVertex.y = Math.min(
            this.syncAABB.minVertex.y,
            m - a
          )),
          (this.syncAABB.maxVertex.x = Math.max(
            this.syncAABB.maxVertex.x,
            h + o
          )),
          (this.syncAABB.maxVertex.y = Math.max(
            this.syncAABB.maxVertex.y,
            m + a
          ));
        var p = this.m_body.m_world.m_broadPhase;
        p.InRange(this.syncAABB)
          ? p.MoveProxy(this.m_proxyId, this.syncAABB)
          : this.m_body.Freeze();
      }
    },
    QuickSync: function (t, e) {
      this.m_R.SetM(e),
        (this.m_position.x =
          t.x +
          (e.col1.x * this.m_localCentroid.x +
            e.col2.x * this.m_localCentroid.y)),
        (this.m_position.y =
          t.y +
          (e.col1.y * this.m_localCentroid.x +
            e.col2.y * this.m_localCentroid.y));
    },
    ResetProxy: function (t) {
      if (this.m_proxyId != b2Pair.b2_nullProxy) {
        var e = t.GetProxy(this.m_proxyId);
        t.DestroyProxy(this.m_proxyId), (e = null);
        var i = b2Math.b2MulMM(this.m_R, this.m_localOBB.R),
          n = b2Math.b2AbsM(i),
          o = b2Math.b2MulMV(n, this.m_localOBB.extents),
          a = b2Math.b2MulMV(this.m_R, this.m_localOBB.center);
        a.Add(this.m_position);
        var r = new b2AABB();
        r.minVertex.SetV(a),
          r.minVertex.Subtract(o),
          r.maxVertex.SetV(a),
          r.maxVertex.Add(o),
          (this.m_proxyId = t.InRange(r)
            ? t.CreateProxy(r, this)
            : b2Pair.b2_nullProxy),
          this.m_proxyId == b2Pair.b2_nullProxy && this.m_body.Freeze();
      }
    },
    Support: function (t, e, i) {
      for (
        var n = t * this.m_R.col1.x + e * this.m_R.col1.y,
          o = t * this.m_R.col2.x + e * this.m_R.col2.y,
          a = 0,
          r = this.m_coreVertices[0].x * n + this.m_coreVertices[0].y * o,
          s = 1;
        s < this.m_vertexCount;
        ++s
      ) {
        var l = this.m_coreVertices[s].x * n + this.m_coreVertices[s].y * o;
        l > r && ((a = s), (r = l));
      }
      i.Set(
        this.m_position.x +
          (this.m_R.col1.x * this.m_coreVertices[a].x +
            this.m_R.col2.x * this.m_coreVertices[a].y),
        this.m_position.y +
          (this.m_R.col1.y * this.m_coreVertices[a].x +
            this.m_R.col2.y * this.m_coreVertices[a].y)
      );
    },
    m_localCentroid: new b2Vec2(),
    m_localOBB: new b2OBB(),
    m_vertices: null,
    m_coreVertices: null,
    m_vertexCount: 0,
    m_normals: null,
  }),
  (b2PolyShape.tempVec = new b2Vec2()),
  (b2PolyShape.tAbsR = new b2Mat22());
var b2Body = Class.create();
(b2Body.prototype = {
  SetOriginPosition: function (t, e) {
    if (!this.IsFrozen()) {
      (this.m_rotation = e),
        this.m_R.Set(this.m_rotation),
        (this.m_position = b2Math.AddVV(
          t,
          b2Math.b2MulMV(this.m_R, this.m_center)
        )),
        this.m_position0.SetV(this.m_position),
        (this.m_rotation0 = this.m_rotation);
      for (var i = this.m_shapeList; null != i; i = i.m_next)
        i.Synchronize(this.m_position, this.m_R, this.m_position, this.m_R);
      this.m_world.m_broadPhase.Commit();
    }
  },
  GetOriginPosition: function () {
    return b2Math.SubtractVV(
      this.m_position,
      b2Math.b2MulMV(this.m_R, this.m_center)
    );
  },
  SetCenterPosition: function (t, e) {
    if (!this.IsFrozen()) {
      (this.m_rotation = e),
        this.m_R.Set(this.m_rotation),
        this.m_position.SetV(t),
        this.m_position0.SetV(this.m_position),
        (this.m_rotation0 = this.m_rotation);
      for (var i = this.m_shapeList; null != i; i = i.m_next)
        i.Synchronize(this.m_position, this.m_R, this.m_position, this.m_R);
      this.m_world.m_broadPhase.Commit();
    }
  },
  GetCenterPosition: function () {
    return this.m_position;
  },
  GetPosition: function () {
    var t, e;
    return (
      (t = this.m_position.x),
      (e = this.m_position.y),
      (0 != this.m_center.x || 0 != this.m_center.y) &&
        ((t -=
          this.m_center.x * Math.cos(-this.m_rotation) +
          this.m_center.y * Math.sin(-this.m_rotation)),
        (e -=
          this.m_center.x * -Math.sin(-this.m_rotation) +
          this.m_center.y * Math.cos(-this.m_rotation))),
      new b2Vec2(t, e)
    );
  },
  GetRotation: function () {
    return this.m_rotation;
  },
  GetRotationMatrix: function () {
    return this.m_R;
  },
  SetLinearVelocity: function (t) {
    this.m_linearVelocity.SetV(t);
  },
  GetLinearVelocity: function () {
    return this.m_linearVelocity;
  },
  SetAngularVelocity: function (t) {
    this.m_angularVelocity = t;
  },
  GetAngularVelocity: function () {
    return this.m_angularVelocity;
  },
  ApplyForce: function (t, e) {
    0 == this.IsSleeping() &&
      (this.m_force.Add(t),
      (this.m_torque += b2Math.b2CrossVV(
        b2Math.SubtractVV(e, this.m_position),
        t
      )));
  },
  ApplyTorque: function (t) {
    0 == this.IsSleeping() && (this.m_torque += t);
  },
  ApplyImpulse: function (t, e) {
    0 == this.IsSleeping() &&
      (this.m_linearVelocity.Add(b2Math.MulFV(this.m_invMass, t)),
      (this.m_angularVelocity +=
        this.m_invI *
        b2Math.b2CrossVV(b2Math.SubtractVV(e, this.m_position), t)));
  },
  GetMass: function () {
    return this.m_mass;
  },
  GetInertia: function () {
    return this.m_I;
  },
  GetWorldPoint: function (t) {
    return b2Math.AddVV(this.m_position, b2Math.b2MulMV(this.m_R, t));
  },
  GetWorldVector: function (t) {
    return b2Math.b2MulMV(this.m_R, t);
  },
  GetLocalPoint: function (t) {
    return b2Math.b2MulTMV(this.m_R, b2Math.SubtractVV(t, this.m_position));
  },
  GetLocalVector: function (t) {
    return b2Math.b2MulTMV(this.m_R, t);
  },
  IsStatic: function () {
    return (this.m_flags & b2Body.e_staticFlag) == b2Body.e_staticFlag;
  },
  IsFrozen: function () {
    return (this.m_flags & b2Body.e_frozenFlag) == b2Body.e_frozenFlag;
  },
  IsSleeping: function () {
    return (this.m_flags & b2Body.e_sleepFlag) == b2Body.e_sleepFlag;
  },
  AllowSleeping: function (t) {
    t
      ? (this.m_flags |= b2Body.e_allowSleepFlag)
      : ((this.m_flags &= ~b2Body.e_allowSleepFlag), this.WakeUp());
  },
  WakeUp: function () {
    (this.m_flags &= ~b2Body.e_sleepFlag), (this.m_sleepTime = 0);
  },
  GoToSleep: function () {
    (this.m_flags |= b2Body.e_sleepFlag),
      this.m_linearVelocity.SetZero(),
      (this.m_angularVelocity = 0);
  },
  GetShapeList: function () {
    return this.m_shapeList;
  },
  GetContactList: function () {
    return this.m_contactList;
  },
  GetJointList: function () {
    return this.m_jointList;
  },
  GetNext: function () {
    return this.m_next;
  },
  GetUserData: function () {
    return this.m_userData;
  },
  initialize: function (t, e) {
    (this.sMat0 = new b2Mat22()),
      (this.m_position = new b2Vec2()),
      (this.m_R = new b2Mat22(0)),
      (this.m_position0 = new b2Vec2());
    var i,
      n,
      o = 0;
    (this.m_flags = 0),
      this.m_position.SetV(t.position),
      (this.m_rotation = t.rotation),
      this.m_R.Set(this.m_rotation),
      this.m_position0.SetV(this.m_position),
      (this.m_rotation0 = this.m_rotation),
      (this.m_world = e),
      (this.m_linearDamping = b2Math.b2Clamp(1 - t.linearDamping, 0, 1)),
      (this.m_angularDamping = b2Math.b2Clamp(1 - t.angularDamping, 0, 1)),
      (this.m_force = new b2Vec2(0, 0)),
      (this.m_torque = 0),
      (this.m_mass = 0);
    var a = new Array(b2Settings.b2_maxShapesPerBody);
    for (o = 0; o < b2Settings.b2_maxShapesPerBody; o++)
      a[o] = new b2MassData();
    for (
      this.m_shapeCount = 0, this.m_center = new b2Vec2(0, 0), o = 0;
      o < b2Settings.b2_maxShapesPerBody && ((i = t.shapes[o]), null != i);
      ++o
    )
      (n = a[o]),
        i.ComputeMass(n),
        (this.m_mass += n.mass),
        (this.m_center.x += n.mass * (i.localPosition.x + n.center.x)),
        (this.m_center.y += n.mass * (i.localPosition.y + n.center.y)),
        ++this.m_shapeCount;
    for (
      this.m_mass > 0
        ? (this.m_center.Multiply(1 / this.m_mass),
          this.m_position.Add(b2Math.b2MulMV(this.m_R, this.m_center)))
        : (this.m_flags |= b2Body.e_staticFlag),
        this.m_I = 0,
        o = 0;
      o < this.m_shapeCount;
      ++o
    ) {
      (i = t.shapes[o]), (n = a[o]), (this.m_I += n.I);
      var r = b2Math.SubtractVV(
        b2Math.AddVV(i.localPosition, n.center),
        this.m_center
      );
      this.m_I += n.mass * b2Math.b2Dot(r, r);
    }
    for (
      this.m_invMass = this.m_mass > 0 ? 1 / this.m_mass : 0,
        this.m_I > 0 && 0 == t.preventRotation
          ? (this.m_invI = 1 / this.m_I)
          : ((this.m_I = 0), (this.m_invI = 0)),
        this.m_linearVelocity = b2Math.AddVV(
          t.linearVelocity,
          b2Math.b2CrossFV(t.angularVelocity, this.m_center)
        ),
        this.m_angularVelocity = t.angularVelocity,
        this.m_jointList = null,
        this.m_contactList = null,
        this.m_prev = null,
        this.m_next = null,
        this.m_shapeList = null,
        o = 0;
      o < this.m_shapeCount;
      ++o
    ) {
      i = t.shapes[o];
      var s = b2Shape.Create(i, this, this.m_center);
      (s.m_next = this.m_shapeList), (this.m_shapeList = s);
    }
    (this.m_sleepTime = 0),
      t.allowSleep && (this.m_flags |= b2Body.e_allowSleepFlag),
      t.isSleeping && (this.m_flags |= b2Body.e_sleepFlag),
      (this.m_flags & b2Body.e_sleepFlag || 0 == this.m_invMass) &&
        (this.m_linearVelocity.Set(0, 0), (this.m_angularVelocity = 0)),
      (this.m_userData = t.userData);
  },
  Destroy: function () {
    for (var t = this.m_shapeList; t; ) {
      var e = t;
      (t = t.m_next), b2Shape.Destroy(e);
    }
  },
  sMat0: new b2Mat22(),
  SynchronizeShapes: function () {
    this.sMat0.Set(this.m_rotation0);
    for (var t = this.m_shapeList; null != t; t = t.m_next)
      t.Synchronize(this.m_position0, this.sMat0, this.m_position, this.m_R);
  },
  QuickSyncShapes: function () {
    for (var t = this.m_shapeList; null != t; t = t.m_next)
      t.QuickSync(this.m_position, this.m_R);
  },
  IsConnected: function (t) {
    for (var e = this.m_jointList; null != e; e = e.next)
      if (e.other == t) return 0 == e.joint.m_collideConnected;
    return !1;
  },
  Freeze: function () {
    (this.m_flags |= b2Body.e_frozenFlag),
      this.m_linearVelocity.SetZero(),
      (this.m_angularVelocity = 0);
    for (var t = this.m_shapeList; null != t; t = t.m_next) t.DestroyProxy();
  },
  m_flags: 0,
  m_position: new b2Vec2(),
  m_rotation: null,
  m_R: new b2Mat22(0),
  m_position0: new b2Vec2(),
  m_rotation0: null,
  m_linearVelocity: null,
  m_angularVelocity: null,
  m_force: null,
  m_torque: null,
  m_center: null,
  m_world: null,
  m_prev: null,
  m_next: null,
  m_shapeList: null,
  m_shapeCount: 0,
  m_jointList: null,
  m_contactList: null,
  m_mass: null,
  m_invMass: null,
  m_I: null,
  m_invI: null,
  m_linearDamping: null,
  m_angularDamping: null,
  m_sleepTime: null,
  m_userData: null,
}),
  (b2Body.e_staticFlag = 1),
  (b2Body.e_frozenFlag = 2),
  (b2Body.e_islandFlag = 4),
  (b2Body.e_sleepFlag = 8),
  (b2Body.e_allowSleepFlag = 16),
  (b2Body.e_destroyFlag = 32);
var b2BodyDef = Class.create();
b2BodyDef.prototype = {
  initialize: function () {
    (this.shapes = new Array()), (this.userData = null);
    for (var t = 0; t < b2Settings.b2_maxShapesPerBody; t++)
      this.shapes[t] = null;
    (this.position = new b2Vec2(0, 0)),
      (this.rotation = 0),
      (this.linearVelocity = new b2Vec2(0, 0)),
      (this.angularVelocity = 0),
      (this.linearDamping = 0),
      (this.angularDamping = 0),
      (this.allowSleep = !0),
      (this.isSleeping = !1),
      (this.preventRotation = !1);
  },
  userData: null,
  shapes: new Array(),
  position: null,
  rotation: null,
  linearVelocity: null,
  angularVelocity: null,
  linearDamping: null,
  angularDamping: null,
  allowSleep: null,
  isSleeping: null,
  preventRotation: null,
  AddShape: function (t) {
    for (var e = 0; e < b2Settings.b2_maxShapesPerBody; ++e)
      if (null == this.shapes[e]) {
        this.shapes[e] = t;
        break;
      }
  },
};
var b2CollisionFilter = Class.create();
(b2CollisionFilter.prototype = {
  ShouldCollide: function (t, e) {
    if (t.m_groupIndex == e.m_groupIndex && 0 != t.m_groupIndex)
      return t.m_groupIndex > 0;
    var i =
      0 != (t.m_maskBits & e.m_categoryBits) &&
      0 != (t.m_categoryBits & e.m_maskBits);
    return i;
  },
  initialize: function () {},
}),
  (b2CollisionFilter.b2_defaultFilter = new b2CollisionFilter());
var b2Island = Class.create();
(b2Island.prototype = {
  initialize: function (t, e, i, n) {
    var o = 0;
    for (
      this.m_bodyCapacity = t,
        this.m_contactCapacity = e,
        this.m_jointCapacity = i,
        this.m_bodyCount = 0,
        this.m_contactCount = 0,
        this.m_jointCount = 0,
        this.m_bodies = new Array(t),
        o = 0;
      t > o;
      o++
    )
      this.m_bodies[o] = null;
    for (this.m_contacts = new Array(e), o = 0; e > o; o++)
      this.m_contacts[o] = null;
    for (this.m_joints = new Array(i), o = 0; i > o; o++)
      this.m_joints[o] = null;
    this.m_allocator = n;
  },
  Clear: function () {
    (this.m_bodyCount = 0), (this.m_contactCount = 0), (this.m_jointCount = 0);
  },
  Solve: function (t, e) {
    var i,
      n = 0;
    for (n = 0; n < this.m_bodyCount; ++n)
      (i = this.m_bodies[n]),
        0 != i.m_invMass &&
          (i.m_linearVelocity.Add(
            b2Math.MulFV(
              t.dt,
              b2Math.AddVV(e, b2Math.MulFV(i.m_invMass, i.m_force))
            )
          ),
          (i.m_angularVelocity += t.dt * i.m_invI * i.m_torque),
          i.m_linearVelocity.Multiply(i.m_linearDamping),
          (i.m_angularVelocity *= i.m_angularDamping),
          i.m_position0.SetV(i.m_position),
          (i.m_rotation0 = i.m_rotation));
    var o = new b2ContactSolver(
      this.m_contacts,
      this.m_contactCount,
      this.m_allocator
    );
    for (o.PreSolve(), n = 0; n < this.m_jointCount; ++n)
      this.m_joints[n].PrepareVelocitySolver();
    for (n = 0; n < t.iterations; ++n) {
      o.SolveVelocityConstraints();
      for (var a = 0; a < this.m_jointCount; ++a)
        this.m_joints[a].SolveVelocityConstraints(t);
    }
    for (n = 0; n < this.m_bodyCount; ++n)
      (i = this.m_bodies[n]),
        0 != i.m_invMass &&
          ((i.m_position.x += t.dt * i.m_linearVelocity.x),
          (i.m_position.y += t.dt * i.m_linearVelocity.y),
          (i.m_rotation += t.dt * i.m_angularVelocity),
          i.m_R.Set(i.m_rotation));
    for (n = 0; n < this.m_jointCount; ++n)
      this.m_joints[n].PreparePositionSolver();
    if (b2World.s_enablePositionCorrection)
      for (
        b2Island.m_positionIterationCount = 0;
        b2Island.m_positionIterationCount < t.iterations;
        ++b2Island.m_positionIterationCount
      ) {
        var r = o.SolvePositionConstraints(b2Settings.b2_contactBaumgarte),
          s = !0;
        for (n = 0; n < this.m_jointCount; ++n) {
          var l = this.m_joints[n].SolvePositionConstraints();
          s = s && l;
        }
        if (r && s) break;
      }
    for (o.PostSolve(), n = 0; n < this.m_bodyCount; ++n)
      (i = this.m_bodies[n]),
        0 != i.m_invMass &&
          (i.m_R.Set(i.m_rotation),
          i.SynchronizeShapes(),
          i.m_force.Set(0, 0),
          (i.m_torque = 0));
  },
  UpdateSleep: function (t) {
    var e,
      i = 0,
      n = Number.MAX_VALUE,
      o =
        b2Settings.b2_linearSleepTolerance * b2Settings.b2_linearSleepTolerance,
      a =
        b2Settings.b2_angularSleepTolerance *
        b2Settings.b2_angularSleepTolerance;
    for (i = 0; i < this.m_bodyCount; ++i)
      (e = this.m_bodies[i]),
        0 != e.m_invMass &&
          (0 == (e.m_flags & b2Body.e_allowSleepFlag) &&
            ((e.m_sleepTime = 0), (n = 0)),
          0 == (e.m_flags & b2Body.e_allowSleepFlag) ||
          e.m_angularVelocity * e.m_angularVelocity > a ||
          b2Math.b2Dot(e.m_linearVelocity, e.m_linearVelocity) > o
            ? ((e.m_sleepTime = 0), (n = 0))
            : ((e.m_sleepTime += t), (n = b2Math.b2Min(n, e.m_sleepTime))));
    if (n >= b2Settings.b2_timeToSleep)
      for (i = 0; i < this.m_bodyCount; ++i)
        (e = this.m_bodies[i]),
          (e.m_flags |= b2Body.e_sleepFlag),
          e.m_linearVelocity.SetZero(),
          (e.m_angularVelocity = 0);
  },
  AddBody: function (t) {
    this.m_bodies[this.m_bodyCount++] = t;
  },
  AddContact: function (t) {
    this.m_contacts[this.m_contactCount++] = t;
  },
  AddJoint: function (t) {
    this.m_joints[this.m_jointCount++] = t;
  },
  m_allocator: null,
  m_bodies: null,
  m_contacts: null,
  m_joints: null,
  m_bodyCount: 0,
  m_jointCount: 0,
  m_contactCount: 0,
  m_bodyCapacity: 0,
  m_contactCapacity: 0,
  m_jointCapacity: 0,
  m_positionError: null,
}),
  (b2Island.m_positionIterationCount = 0);
var b2TimeStep = Class.create();
b2TimeStep.prototype = {
  dt: null,
  inv_dt: null,
  iterations: 0,
  initialize: function () {},
};
var b2ContactNode = Class.create();
b2ContactNode.prototype = {
  other: null,
  contact: null,
  prev: null,
  next: null,
  initialize: function () {},
};
var b2Contact = Class.create();
(b2Contact.prototype = {
  GetManifolds: function () {
    return null;
  },
  GetManifoldCount: function () {
    return this.m_manifoldCount;
  },
  GetNext: function () {
    return this.m_next;
  },
  GetShape1: function () {
    return this.m_shape1;
  },
  GetShape2: function () {
    return this.m_shape2;
  },
  initialize: function (t, e) {
    return (
      (this.m_node1 = new b2ContactNode()),
      (this.m_node2 = new b2ContactNode()),
      (this.m_flags = 0),
      t && e
        ? ((this.m_shape1 = t),
          (this.m_shape2 = e),
          (this.m_manifoldCount = 0),
          (this.m_friction = Math.sqrt(
            this.m_shape1.m_friction * this.m_shape2.m_friction
          )),
          (this.m_restitution = b2Math.b2Max(
            this.m_shape1.m_restitution,
            this.m_shape2.m_restitution
          )),
          (this.m_prev = null),
          (this.m_next = null),
          (this.m_node1.contact = null),
          (this.m_node1.prev = null),
          (this.m_node1.next = null),
          (this.m_node1.other = null),
          (this.m_node2.contact = null),
          (this.m_node2.prev = null),
          (this.m_node2.next = null),
          void (this.m_node2.other = null))
        : ((this.m_shape1 = null), void (this.m_shape2 = null))
    );
  },
  Evaluate: function () {},
  m_flags: 0,
  m_prev: null,
  m_next: null,
  m_node1: new b2ContactNode(),
  m_node2: new b2ContactNode(),
  m_shape1: null,
  m_shape2: null,
  m_manifoldCount: 0,
  m_friction: null,
  m_restitution: null,
}),
  (b2Contact.e_islandFlag = 1),
  (b2Contact.e_destroyFlag = 2),
  (b2Contact.AddType = function (t, e, i, n) {
    (b2Contact.s_registers[i][n].createFcn = t),
      (b2Contact.s_registers[i][n].destroyFcn = e),
      (b2Contact.s_registers[i][n].primary = !0),
      i != n &&
        ((b2Contact.s_registers[n][i].createFcn = t),
        (b2Contact.s_registers[n][i].destroyFcn = e),
        (b2Contact.s_registers[n][i].primary = !1));
  }),
  (b2Contact.InitializeRegisters = function () {
    b2Contact.s_registers = new Array(b2Shape.e_shapeTypeCount);
    for (var t = 0; t < b2Shape.e_shapeTypeCount; t++) {
      b2Contact.s_registers[t] = new Array(b2Shape.e_shapeTypeCount);
      for (var e = 0; e < b2Shape.e_shapeTypeCount; e++)
        b2Contact.s_registers[t][e] = new b2ContactRegister();
    }
    b2Contact.AddType(
      b2CircleContact.Create,
      b2CircleContact.Destroy,
      b2Shape.e_circleShape,
      b2Shape.e_circleShape
    ),
      b2Contact.AddType(
        b2PolyAndCircleContact.Create,
        b2PolyAndCircleContact.Destroy,
        b2Shape.e_polyShape,
        b2Shape.e_circleShape
      ),
      b2Contact.AddType(
        b2PolyContact.Create,
        b2PolyContact.Destroy,
        b2Shape.e_polyShape,
        b2Shape.e_polyShape
      );
  }),
  (b2Contact.Create = function (t, e, i) {
    0 == b2Contact.s_initialized &&
      (b2Contact.InitializeRegisters(), (b2Contact.s_initialized = !0));
    var n = t.m_type,
      o = e.m_type,
      a = b2Contact.s_registers[n][o].createFcn;
    if (a) {
      if (b2Contact.s_registers[n][o].primary) return a(t, e, i);
      for (var r = a(e, t, i), s = 0; s < r.GetManifoldCount(); ++s) {
        var l = r.GetManifolds()[s];
        l.normal = l.normal.Negative();
      }
      return r;
    }
    return null;
  }),
  (b2Contact.Destroy = function (t, e) {
    t.GetManifoldCount() > 0 &&
      (t.m_shape1.m_body.WakeUp(), t.m_shape2.m_body.WakeUp());
    var i = t.m_shape1.m_type,
      n = t.m_shape2.m_type,
      o = b2Contact.s_registers[i][n].destroyFcn;
    o(t, e);
  }),
  (b2Contact.s_registers = null),
  (b2Contact.s_initialized = !1);
var b2ContactConstraint = Class.create();
b2ContactConstraint.prototype = {
  initialize: function () {
    (this.normal = new b2Vec2()),
      (this.points = new Array(b2Settings.b2_maxManifoldPoints));
    for (var t = 0; t < b2Settings.b2_maxManifoldPoints; t++)
      this.points[t] = new b2ContactConstraintPoint();
  },
  points: null,
  normal: new b2Vec2(),
  manifold: null,
  body1: null,
  body2: null,
  friction: null,
  restitution: null,
  pointCount: 0,
};
var b2ContactConstraintPoint = Class.create();
b2ContactConstraintPoint.prototype = {
  localAnchor1: new b2Vec2(),
  localAnchor2: new b2Vec2(),
  normalImpulse: null,
  tangentImpulse: null,
  positionImpulse: null,
  normalMass: null,
  tangentMass: null,
  separation: null,
  velocityBias: null,
  initialize: function () {
    (this.localAnchor1 = new b2Vec2()), (this.localAnchor2 = new b2Vec2());
  },
};
var b2ContactRegister = Class.create();
b2ContactRegister.prototype = {
  createFcn: null,
  destroyFcn: null,
  primary: null,
  initialize: function () {},
};
var b2ContactSolver = Class.create();
b2ContactSolver.prototype = {
  initialize: function (t, e, i) {
    (this.m_constraints = new Array()), (this.m_allocator = i);
    var n,
      o,
      a = 0;
    for (this.m_constraintCount = 0, a = 0; e > a; ++a)
      this.m_constraintCount += t[a].GetManifoldCount();
    for (a = 0; a < this.m_constraintCount; a++)
      this.m_constraints[a] = new b2ContactConstraint();
    var r = 0;
    for (a = 0; e > a; ++a)
      for (
        var s = t[a],
          l = s.m_shape1.m_body,
          c = s.m_shape2.m_body,
          h = s.GetManifoldCount(),
          m = s.GetManifolds(),
          p = s.m_friction,
          u = s.m_restitution,
          d = l.m_linearVelocity.x,
          y = l.m_linearVelocity.y,
          b = c.m_linearVelocity.x,
          _ = c.m_linearVelocity.y,
          g = l.m_angularVelocity,
          f = c.m_angularVelocity,
          v = 0;
        h > v;
        ++v
      ) {
        var x = m[v],
          S = x.normal.x,
          w = x.normal.y,
          C = this.m_constraints[r];
        (C.body1 = l),
          (C.body2 = c),
          (C.manifold = x),
          (C.normal.x = S),
          (C.normal.y = w),
          (C.pointCount = x.pointCount),
          (C.friction = p),
          (C.restitution = u);
        for (var A = 0; A < C.pointCount; ++A) {
          var B = x.points[A],
            M = C.points[A];
          (M.normalImpulse = B.normalImpulse),
            (M.tangentImpulse = B.tangentImpulse),
            (M.separation = B.separation);
          var I = B.position.x - l.m_position.x,
            T = B.position.y - l.m_position.y,
            O = B.position.x - c.m_position.x,
            P = B.position.y - c.m_position.y;
          (n = M.localAnchor1),
            (o = l.m_R),
            (n.x = I * o.col1.x + T * o.col1.y),
            (n.y = I * o.col2.x + T * o.col2.y),
            (n = M.localAnchor2),
            (o = c.m_R),
            (n.x = O * o.col1.x + P * o.col1.y),
            (n.y = O * o.col2.x + P * o.col2.y);
          var E = I * I + T * T,
            k = O * O + P * P,
            L = I * S + T * w,
            V = O * S + P * w,
            F = l.m_invMass + c.m_invMass;
          (F += l.m_invI * (E - L * L) + c.m_invI * (k - V * V)),
            (M.normalMass = 1 / F);
          var j = w,
            U = -S,
            D = I * j + T * U,
            R = O * j + P * U,
            N = l.m_invMass + c.m_invMass;
          (N += l.m_invI * (E - D * D) + c.m_invI * (k - R * R)),
            (M.tangentMass = 1 / N),
            (M.velocityBias = 0),
            M.separation > 0 && (M.velocityBias = -60 * M.separation);
          var G = b + -f * P - d - -g * T,
            J = _ + f * O - y - g * I,
            H = C.normal.x * G + C.normal.y * J;
          H < -b2Settings.b2_velocityThreshold &&
            (M.velocityBias += -C.restitution * H);
        }
        ++r;
      }
  },
  PreSolve: function () {
    for (var t, e, i = 0; i < this.m_constraintCount; ++i) {
      var n = this.m_constraints[i],
        o = n.body1,
        a = n.body2,
        r = o.m_invMass,
        s = o.m_invI,
        l = a.m_invMass,
        c = a.m_invI,
        h = n.normal.x,
        m = n.normal.y,
        p = m,
        u = -h,
        d = 0,
        y = 0;
      if (b2World.s_enableWarmStarting)
        for (y = n.pointCount, d = 0; y > d; ++d) {
          var b = n.points[d],
            _ = b.normalImpulse * h + b.tangentImpulse * p,
            g = b.normalImpulse * m + b.tangentImpulse * u;
          (e = o.m_R), (t = b.localAnchor1);
          var f = e.col1.x * t.x + e.col2.x * t.y,
            v = e.col1.y * t.x + e.col2.y * t.y;
          (e = a.m_R), (t = b.localAnchor2);
          var x = e.col1.x * t.x + e.col2.x * t.y,
            S = e.col1.y * t.x + e.col2.y * t.y;
          (o.m_angularVelocity -= s * (f * g - v * _)),
            (o.m_linearVelocity.x -= r * _),
            (o.m_linearVelocity.y -= r * g),
            (a.m_angularVelocity += c * (x * g - S * _)),
            (a.m_linearVelocity.x += l * _),
            (a.m_linearVelocity.y += l * g),
            (b.positionImpulse = 0);
        }
      else
        for (y = n.pointCount, d = 0; y > d; ++d) {
          var w = n.points[d];
          (w.normalImpulse = 0),
            (w.tangentImpulse = 0),
            (w.positionImpulse = 0);
        }
    }
  },
  SolveVelocityConstraints: function () {
    for (
      var t, e, i, n, o, a, r, s, l, c, h, m, p, u = 0, d = 0;
      d < this.m_constraintCount;
      ++d
    ) {
      var y = this.m_constraints[d],
        b = y.body1,
        _ = y.body2,
        g = b.m_angularVelocity,
        f = b.m_linearVelocity,
        v = _.m_angularVelocity,
        x = _.m_linearVelocity,
        S = b.m_invMass,
        w = b.m_invI,
        C = _.m_invMass,
        A = _.m_invI,
        B = y.normal.x,
        M = y.normal.y,
        I = M,
        T = -B,
        O = y.pointCount;
      for (u = 0; O > u; ++u) {
        (t = y.points[u]),
          (m = b.m_R),
          (p = t.localAnchor1),
          (e = m.col1.x * p.x + m.col2.x * p.y),
          (i = m.col1.y * p.x + m.col2.y * p.y),
          (m = _.m_R),
          (p = t.localAnchor2),
          (n = m.col1.x * p.x + m.col2.x * p.y),
          (o = m.col1.y * p.x + m.col2.y * p.y),
          (a = x.x + -v * o - f.x - -g * i),
          (r = x.y + v * n - f.y - g * e);
        var P = a * B + r * M;
        (s = -t.normalMass * (P - t.velocityBias)),
          (l = b2Math.b2Max(t.normalImpulse + s, 0)),
          (s = l - t.normalImpulse),
          (c = s * B),
          (h = s * M),
          (f.x -= S * c),
          (f.y -= S * h),
          (g -= w * (e * h - i * c)),
          (x.x += C * c),
          (x.y += C * h),
          (v += A * (n * h - o * c)),
          (t.normalImpulse = l),
          (a = x.x + -v * o - f.x - -g * i),
          (r = x.y + v * n - f.y - g * e);
        var E = a * I + r * T;
        s = t.tangentMass * -E;
        var k = y.friction * t.normalImpulse;
        (l = b2Math.b2Clamp(t.tangentImpulse + s, -k, k)),
          (s = l - t.tangentImpulse),
          (c = s * I),
          (h = s * T),
          (f.x -= S * c),
          (f.y -= S * h),
          (g -= w * (e * h - i * c)),
          (x.x += C * c),
          (x.y += C * h),
          (v += A * (n * h - o * c)),
          (t.tangentImpulse = l);
      }
      (b.m_angularVelocity = g), (_.m_angularVelocity = v);
    }
  },
  SolvePositionConstraints: function (t) {
    for (var e, i, n = 0, o = 0; o < this.m_constraintCount; ++o) {
      for (
        var a = this.m_constraints[o],
          r = a.body1,
          s = a.body2,
          l = r.m_position,
          c = r.m_rotation,
          h = s.m_position,
          m = s.m_rotation,
          p = r.m_invMass,
          u = r.m_invI,
          d = s.m_invMass,
          y = s.m_invI,
          b = a.normal.x,
          _ = a.normal.y,
          g = a.pointCount,
          f = 0;
        g > f;
        ++f
      ) {
        var v = a.points[f];
        (e = r.m_R), (i = v.localAnchor1);
        var x = e.col1.x * i.x + e.col2.x * i.y,
          S = e.col1.y * i.x + e.col2.y * i.y;
        (e = s.m_R), (i = v.localAnchor2);
        var w = e.col1.x * i.x + e.col2.x * i.y,
          C = e.col1.y * i.x + e.col2.y * i.y,
          A = l.x + x,
          B = l.y + S,
          M = h.x + w,
          I = h.y + C,
          T = M - A,
          O = I - B,
          P = T * b + O * _ + v.separation;
        n = b2Math.b2Min(n, P);
        var E =
            t *
            b2Math.b2Clamp(
              P + b2Settings.b2_linearSlop,
              -b2Settings.b2_maxLinearCorrection,
              0
            ),
          k = -v.normalMass * E,
          L = v.positionImpulse;
        (v.positionImpulse = b2Math.b2Max(L + k, 0)),
          (k = v.positionImpulse - L);
        var V = k * b,
          F = k * _;
        (l.x -= p * V),
          (l.y -= p * F),
          (c -= u * (x * F - S * V)),
          r.m_R.Set(c),
          (h.x += d * V),
          (h.y += d * F),
          (m += y * (w * F - C * V)),
          s.m_R.Set(m);
      }
      (r.m_rotation = c), (s.m_rotation = m);
    }
    return n >= -b2Settings.b2_linearSlop;
  },
  PostSolve: function () {
    for (var t = 0; t < this.m_constraintCount; ++t)
      for (
        var e = this.m_constraints[t], i = e.manifold, n = 0;
        n < e.pointCount;
        ++n
      ) {
        var o = i.points[n],
          a = e.points[n];
        (o.normalImpulse = a.normalImpulse),
          (o.tangentImpulse = a.tangentImpulse);
      }
  },
  m_allocator: null,
  m_constraints: new Array(),
  m_constraintCount: 0,
};
var b2CircleContact = Class.create();
Object.extend(b2CircleContact.prototype, b2Contact.prototype),
  Object.extend(b2CircleContact.prototype, {
    initialize: function (t, e) {
      return (
        (this.m_node1 = new b2ContactNode()),
        (this.m_node2 = new b2ContactNode()),
        (this.m_flags = 0),
        t && e
          ? ((this.m_shape1 = t),
            (this.m_shape2 = e),
            (this.m_manifoldCount = 0),
            (this.m_friction = Math.sqrt(
              this.m_shape1.m_friction * this.m_shape2.m_friction
            )),
            (this.m_restitution = b2Math.b2Max(
              this.m_shape1.m_restitution,
              this.m_shape2.m_restitution
            )),
            (this.m_prev = null),
            (this.m_next = null),
            (this.m_node1.contact = null),
            (this.m_node1.prev = null),
            (this.m_node1.next = null),
            (this.m_node1.other = null),
            (this.m_node2.contact = null),
            (this.m_node2.prev = null),
            (this.m_node2.next = null),
            (this.m_node2.other = null),
            (this.m_manifold = [new b2Manifold()]),
            (this.m_manifold[0].pointCount = 0),
            (this.m_manifold[0].points[0].normalImpulse = 0),
            void (this.m_manifold[0].points[0].tangentImpulse = 0))
          : ((this.m_shape1 = null), void (this.m_shape2 = null))
      );
    },
    Evaluate: function () {
      b2Collision.b2CollideCircle(
        this.m_manifold[0],
        this.m_shape1,
        this.m_shape2,
        !1
      ),
        (this.m_manifoldCount = this.m_manifold[0].pointCount > 0 ? 1 : 0);
    },
    GetManifolds: function () {
      return this.m_manifold;
    },
    m_manifold: [new b2Manifold()],
  }),
  (b2CircleContact.Create = function (t, e) {
    return new b2CircleContact(t, e);
  }),
  (b2CircleContact.Destroy = function () {});
var b2Conservative = Class.create();
(b2Conservative.prototype = { initialize: function () {} }),
  (b2Conservative.R1 = new b2Mat22()),
  (b2Conservative.R2 = new b2Mat22()),
  (b2Conservative.x1 = new b2Vec2()),
  (b2Conservative.x2 = new b2Vec2()),
  (b2Conservative.Conservative = function (t, e) {
    var i = t.GetBody(),
      n = e.GetBody(),
      o = i.m_position.x - i.m_position0.x,
      a = i.m_position.y - i.m_position0.y,
      r = i.m_rotation - i.m_rotation0,
      s = n.m_position.x - n.m_position0.x,
      l = n.m_position.y - n.m_position0.y,
      c = n.m_rotation - n.m_rotation0,
      h = t.GetMaxRadius(),
      m = e.GetMaxRadius(),
      p = i.m_position0.x,
      u = i.m_position0.y,
      y = i.m_rotation0,
      b = n.m_position0.x,
      _ = n.m_position0.y,
      g = n.m_rotation0,
      f = p,
      v = u,
      x = y,
      S = b,
      w = _,
      C = g;
    b2Conservative.R1.Set(x),
      b2Conservative.R2.Set(C),
      t.QuickSync(p1, b2Conservative.R1),
      e.QuickSync(p2, b2Conservative.R2);
    for (var A, B, M = 0, I = 10, T = 0, O = !0, P = 0; I > P; ++P) {
      var E = b2Distance.Distance(b2Conservative.x1, b2Conservative.x2, t, e);
      if (E < b2Settings.b2_linearSlop) {
        O = 0 == P ? !1 : !0;
        break;
      }
      if (0 == P) {
        (A = b2Conservative.x2.x - b2Conservative.x1.x),
          (B = b2Conservative.x2.y - b2Conservative.x1.y);
        var k =
          (Math.sqrt(A * A + B * B),
          A * (o - s) + B * (a - l) + Math.abs(r) * h + Math.abs(c) * m);
        if (Math.abs(k) < Number.MIN_VALUE) {
          O = !1;
          break;
        }
        T = 1 / k;
      }
      var L = E * T,
        V = M + L;
      if (0 > V || V > 1) {
        O = !1;
        break;
      }
      if (V < (1 + 100 * Number.MIN_VALUE) * M) {
        O = !0;
        break;
      }
      (M = V),
        (f = p + M * v1.x),
        (v = u + M * v1.y),
        (x = y + M * r),
        (S = b + M * v2.x),
        (w = _ + M * v2.y),
        (C = g + M * c),
        b2Conservative.R1.Set(x),
        b2Conservative.R2.Set(C),
        t.QuickSync(p1, b2Conservative.R1),
        e.QuickSync(p2, b2Conservative.R2);
    }
    if (O) {
      (A = b2Conservative.x2.x - b2Conservative.x1.x),
        (B = b2Conservative.x2.y - b2Conservative.x1.y);
      var F = Math.sqrt(A * A + B * B);
      return (
        F > FLT_EPSILON && (d *= b2_linearSlop / F),
        i.IsStatic()
          ? ((i.m_position.x = f), (i.m_position.y = v))
          : ((i.m_position.x = f - A), (i.m_position.y = v - B)),
        (i.m_rotation = x),
        i.m_R.Set(x),
        i.QuickSyncShapes(),
        n.IsStatic()
          ? ((n.m_position.x = S), (n.m_position.y = w))
          : ((n.m_position.x = S + A), (n.m_position.y = w + B)),
        (n.m_position.x = S + A),
        (n.m_position.y = w + B),
        (n.m_rotation = C),
        n.m_R.Set(C),
        n.QuickSyncShapes(),
        !0
      );
    }
    return (
      t.QuickSync(i.m_position, i.m_R), e.QuickSync(n.m_position, n.m_R), !1
    );
  });
var b2NullContact = Class.create();
Object.extend(b2NullContact.prototype, b2Contact.prototype),
  Object.extend(b2NullContact.prototype, {
    initialize: function (t, e) {
      return (
        (this.m_node1 = new b2ContactNode()),
        (this.m_node2 = new b2ContactNode()),
        (this.m_flags = 0),
        t && e
          ? ((this.m_shape1 = t),
            (this.m_shape2 = e),
            (this.m_manifoldCount = 0),
            (this.m_friction = Math.sqrt(
              this.m_shape1.m_friction * this.m_shape2.m_friction
            )),
            (this.m_restitution = b2Math.b2Max(
              this.m_shape1.m_restitution,
              this.m_shape2.m_restitution
            )),
            (this.m_prev = null),
            (this.m_next = null),
            (this.m_node1.contact = null),
            (this.m_node1.prev = null),
            (this.m_node1.next = null),
            (this.m_node1.other = null),
            (this.m_node2.contact = null),
            (this.m_node2.prev = null),
            (this.m_node2.next = null),
            void (this.m_node2.other = null))
          : ((this.m_shape1 = null), void (this.m_shape2 = null))
      );
    },
    Evaluate: function () {},
    GetManifolds: function () {
      return null;
    },
  });
var b2PolyAndCircleContact = Class.create();
Object.extend(b2PolyAndCircleContact.prototype, b2Contact.prototype),
  Object.extend(b2PolyAndCircleContact.prototype, {
    initialize: function (t, e) {
      return (
        (this.m_node1 = new b2ContactNode()),
        (this.m_node2 = new b2ContactNode()),
        (this.m_flags = 0),
        t && e
          ? ((this.m_shape1 = t),
            (this.m_shape2 = e),
            (this.m_manifoldCount = 0),
            (this.m_friction = Math.sqrt(
              this.m_shape1.m_friction * this.m_shape2.m_friction
            )),
            (this.m_restitution = b2Math.b2Max(
              this.m_shape1.m_restitution,
              this.m_shape2.m_restitution
            )),
            (this.m_prev = null),
            (this.m_next = null),
            (this.m_node1.contact = null),
            (this.m_node1.prev = null),
            (this.m_node1.next = null),
            (this.m_node1.other = null),
            (this.m_node2.contact = null),
            (this.m_node2.prev = null),
            (this.m_node2.next = null),
            (this.m_node2.other = null),
            (this.m_manifold = [new b2Manifold()]),
            b2Settings.b2Assert(this.m_shape1.m_type == b2Shape.e_polyShape),
            b2Settings.b2Assert(this.m_shape2.m_type == b2Shape.e_circleShape),
            (this.m_manifold[0].pointCount = 0),
            (this.m_manifold[0].points[0].normalImpulse = 0),
            void (this.m_manifold[0].points[0].tangentImpulse = 0))
          : ((this.m_shape1 = null), void (this.m_shape2 = null))
      );
    },
    Evaluate: function () {
      b2Collision.b2CollidePolyAndCircle(
        this.m_manifold[0],
        this.m_shape1,
        this.m_shape2,
        !1
      ),
        (this.m_manifoldCount = this.m_manifold[0].pointCount > 0 ? 1 : 0);
    },
    GetManifolds: function () {
      return this.m_manifold;
    },
    m_manifold: [new b2Manifold()],
  }),
  (b2PolyAndCircleContact.Create = function (t, e) {
    return new b2PolyAndCircleContact(t, e);
  }),
  (b2PolyAndCircleContact.Destroy = function () {});
var b2PolyContact = Class.create();
Object.extend(b2PolyContact.prototype, b2Contact.prototype),
  Object.extend(b2PolyContact.prototype, {
    initialize: function (t, e) {
      return (
        (this.m_node1 = new b2ContactNode()),
        (this.m_node2 = new b2ContactNode()),
        (this.m_flags = 0),
        t && e
          ? ((this.m_shape1 = t),
            (this.m_shape2 = e),
            (this.m_manifoldCount = 0),
            (this.m_friction = Math.sqrt(
              this.m_shape1.m_friction * this.m_shape2.m_friction
            )),
            (this.m_restitution = b2Math.b2Max(
              this.m_shape1.m_restitution,
              this.m_shape2.m_restitution
            )),
            (this.m_prev = null),
            (this.m_next = null),
            (this.m_node1.contact = null),
            (this.m_node1.prev = null),
            (this.m_node1.next = null),
            (this.m_node1.other = null),
            (this.m_node2.contact = null),
            (this.m_node2.prev = null),
            (this.m_node2.next = null),
            (this.m_node2.other = null),
            (this.m0 = new b2Manifold()),
            (this.m_manifold = [new b2Manifold()]),
            void (this.m_manifold[0].pointCount = 0))
          : ((this.m_shape1 = null), void (this.m_shape2 = null))
      );
    },
    m0: new b2Manifold(),
    Evaluate: function () {
      for (
        var t = this.m_manifold[0], e = this.m0.points, i = 0;
        i < t.pointCount;
        i++
      ) {
        var n = e[i],
          o = t.points[i];
        (n.normalImpulse = o.normalImpulse),
          (n.tangentImpulse = o.tangentImpulse),
          (n.id = o.id.Copy());
      }
      if (
        ((this.m0.pointCount = t.pointCount),
        b2Collision.b2CollidePoly(t, this.m_shape1, this.m_shape2, !1),
        t.pointCount > 0)
      ) {
        for (var a = [!1, !1], r = 0; r < t.pointCount; ++r) {
          var s = t.points[r];
          (s.normalImpulse = 0), (s.tangentImpulse = 0);
          for (var l = s.id.key, c = 0; c < this.m0.pointCount; ++c)
            if (1 != a[c]) {
              var h = this.m0.points[c],
                m = h.id;
              if (m.key == l) {
                (a[c] = !0),
                  (s.normalImpulse = h.normalImpulse),
                  (s.tangentImpulse = h.tangentImpulse);
                break;
              }
            }
        }
        this.m_manifoldCount = 1;
      } else this.m_manifoldCount = 0;
    },
    GetManifolds: function () {
      return this.m_manifold;
    },
    m_manifold: [new b2Manifold()],
  }),
  (b2PolyContact.Create = function (t, e) {
    return new b2PolyContact(t, e);
  }),
  (b2PolyContact.Destroy = function () {});
var b2ContactManager = Class.create();
Object.extend(b2ContactManager.prototype, b2PairCallback.prototype),
  Object.extend(b2ContactManager.prototype, {
    initialize: function () {
      (this.m_nullContact = new b2NullContact()),
        (this.m_world = null),
        (this.m_destroyImmediate = !1);
    },
    PairAdded: function (t, e) {
      var i = t,
        n = e,
        o = i.m_body,
        a = n.m_body;
      if (o.IsStatic() && a.IsStatic()) return this.m_nullContact;
      if (i.m_body == n.m_body) return this.m_nullContact;
      if (a.IsConnected(o)) return this.m_nullContact;
      if (
        null != this.m_world.m_filter &&
        0 == this.m_world.m_filter.ShouldCollide(i, n)
      )
        return this.m_nullContact;
      if (0 == a.m_invMass) {
        var r = i;
        (i = n), (n = r);
        var s = o;
        (o = a), (a = s);
      }
      var l = b2Contact.Create(i, n, this.m_world.m_blockAllocator);
      return null == l
        ? this.m_nullContact
        : ((l.m_prev = null),
          (l.m_next = this.m_world.m_contactList),
          null != this.m_world.m_contactList &&
            (this.m_world.m_contactList.m_prev = l),
          (this.m_world.m_contactList = l),
          this.m_world.m_contactCount++,
          l);
    },
    PairRemoved: function (t, e, i) {
      if (null != i) {
        var n = i;
        n != this.m_nullContact &&
          (1 == this.m_destroyImmediate
            ? (this.DestroyContact(n), (n = null))
            : (n.m_flags |= b2Contact.e_destroyFlag));
      }
    },
    DestroyContact: function (t) {
      if (
        (t.m_prev && (t.m_prev.m_next = t.m_next),
        t.m_next && (t.m_next.m_prev = t.m_prev),
        t == this.m_world.m_contactList &&
          (this.m_world.m_contactList = t.m_next),
        t.GetManifoldCount() > 0)
      ) {
        var e = t.m_shape1.m_body,
          i = t.m_shape2.m_body,
          n = t.m_node1,
          o = t.m_node2;
        e.WakeUp(),
          i.WakeUp(),
          n.prev && (n.prev.next = n.next),
          n.next && (n.next.prev = n.prev),
          n == e.m_contactList && (e.m_contactList = n.next),
          (n.prev = null),
          (n.next = null),
          o.prev && (o.prev.next = o.next),
          o.next && (o.next.prev = o.prev),
          o == i.m_contactList && (i.m_contactList = o.next),
          (o.prev = null),
          (o.next = null);
      }
      b2Contact.Destroy(t, this.m_world.m_blockAllocator),
        --this.m_world.m_contactCount;
    },
    CleanContactList: function () {
      for (var t = this.m_world.m_contactList; null != t; ) {
        var e = t;
        (t = t.m_next),
          e.m_flags & b2Contact.e_destroyFlag &&
            (this.DestroyContact(e), (e = null));
      }
    },
    Collide: function () {
      for (
        var t, e, i, n, o = this.m_world.m_contactList;
        null != o;
        o = o.m_next
      )
        if (
          !o.m_shape1.m_body.IsSleeping() ||
          !o.m_shape2.m_body.IsSleeping()
        ) {
          var a = o.GetManifoldCount();
          o.Evaluate();
          var r = o.GetManifoldCount();
          0 == a && r > 0
            ? ((t = o.m_shape1.m_body),
              (e = o.m_shape2.m_body),
              (i = o.m_node1),
              (n = o.m_node2),
              (i.contact = o),
              (i.other = e),
              (i.prev = null),
              (i.next = t.m_contactList),
              null != i.next && (i.next.prev = o.m_node1),
              (t.m_contactList = o.m_node1),
              (n.contact = o),
              (n.other = t),
              (n.prev = null),
              (n.next = e.m_contactList),
              null != n.next && (n.next.prev = n),
              (e.m_contactList = n))
            : a > 0 &&
              0 == r &&
              ((t = o.m_shape1.m_body),
              (e = o.m_shape2.m_body),
              (i = o.m_node1),
              (n = o.m_node2),
              i.prev && (i.prev.next = i.next),
              i.next && (i.next.prev = i.prev),
              i == t.m_contactList && (t.m_contactList = i.next),
              (i.prev = null),
              (i.next = null),
              n.prev && (n.prev.next = n.next),
              n.next && (n.next.prev = n.prev),
              n == e.m_contactList && (e.m_contactList = n.next),
              (n.prev = null),
              (n.next = null));
        }
    },
    m_world: null,
    m_nullContact: new b2NullContact(),
    m_destroyImmediate: null,
  });
var b2World = Class.create();
(b2World.prototype = {
  initialize: function (t, e, i) {
    (this.step = new b2TimeStep()),
      (this.m_contactManager = new b2ContactManager()),
      (this.m_listener = null),
      (this.m_filter = b2CollisionFilter.b2_defaultFilter),
      (this.m_bodyList = null),
      (this.m_contactList = null),
      (this.m_jointList = null),
      (this.m_bodyCount = 0),
      (this.m_contactCount = 0),
      (this.m_jointCount = 0),
      (this.m_bodyDestroyList = null),
      (this.m_allowSleep = i),
      (this.m_gravity = e),
      (this.m_contactManager.m_world = this),
      (this.m_broadPhase = new b2BroadPhase(t, this.m_contactManager));
    var n = new b2BodyDef();
    this.m_groundBody = this.CreateBody(n);
  },
  SetListener: function (t) {
    this.m_listener = t;
  },
  SetFilter: function (t) {
    this.m_filter = t;
  },
  CreateBody: function (t) {
    var e = new b2Body(t, this);
    return (
      (e.m_prev = null),
      (e.m_next = this.m_bodyList),
      this.m_bodyList && (this.m_bodyList.m_prev = e),
      (this.m_bodyList = e),
      ++this.m_bodyCount,
      e
    );
  },
  DestroyBody: function (t) {
    t.m_flags & b2Body.e_destroyFlag ||
      (t.m_prev && (t.m_prev.m_next = t.m_next),
      t.m_next && (t.m_next.m_prev = t.m_prev),
      t == this.m_bodyList && (this.m_bodyList = t.m_next),
      (t.m_flags |= b2Body.e_destroyFlag),
      --this.m_bodyCount,
      (t.m_prev = null),
      (t.m_next = this.m_bodyDestroyList),
      (this.m_bodyDestroyList = t));
  },
  CleanBodyList: function () {
    this.m_contactManager.m_destroyImmediate = !0;
    for (var t = this.m_bodyDestroyList; t; ) {
      var e = t;
      t = t.m_next;
      for (var i = e.m_jointList; i; ) {
        var n = i;
        (i = i.next),
          this.m_listener && this.m_listener.NotifyJointDestroyed(n.joint),
          this.DestroyJoint(n.joint);
      }
      e.Destroy();
    }
    (this.m_bodyDestroyList = null),
      (this.m_contactManager.m_destroyImmediate = !1);
  },
  CreateJoint: function (t) {
    var e = b2Joint.Create(t, this.m_blockAllocator);
    if (
      ((e.m_prev = null),
      (e.m_next = this.m_jointList),
      this.m_jointList && (this.m_jointList.m_prev = e),
      (this.m_jointList = e),
      ++this.m_jointCount,
      (e.m_node1.joint = e),
      (e.m_node1.other = e.m_body2),
      (e.m_node1.prev = null),
      (e.m_node1.next = e.m_body1.m_jointList),
      e.m_body1.m_jointList && (e.m_body1.m_jointList.prev = e.m_node1),
      (e.m_body1.m_jointList = e.m_node1),
      (e.m_node2.joint = e),
      (e.m_node2.other = e.m_body1),
      (e.m_node2.prev = null),
      (e.m_node2.next = e.m_body2.m_jointList),
      e.m_body2.m_jointList && (e.m_body2.m_jointList.prev = e.m_node2),
      (e.m_body2.m_jointList = e.m_node2),
      0 == t.collideConnected)
    )
      for (
        var i = t.body1.m_shapeCount < t.body2.m_shapeCount ? t.body1 : t.body2,
          n = i.m_shapeList;
        n;
        n = n.m_next
      )
        n.ResetProxy(this.m_broadPhase);
    return e;
  },
  DestroyJoint: function (t) {
    var e = t.m_collideConnected;
    t.m_prev && (t.m_prev.m_next = t.m_next),
      t.m_next && (t.m_next.m_prev = t.m_prev),
      t == this.m_jointList && (this.m_jointList = t.m_next);
    var i = t.m_body1,
      n = t.m_body2;
    if (
      (i.WakeUp(),
      n.WakeUp(),
      t.m_node1.prev && (t.m_node1.prev.next = t.m_node1.next),
      t.m_node1.next && (t.m_node1.next.prev = t.m_node1.prev),
      t.m_node1 == i.m_jointList && (i.m_jointList = t.m_node1.next),
      (t.m_node1.prev = null),
      (t.m_node1.next = null),
      t.m_node2.prev && (t.m_node2.prev.next = t.m_node2.next),
      t.m_node2.next && (t.m_node2.next.prev = t.m_node2.prev),
      t.m_node2 == n.m_jointList && (n.m_jointList = t.m_node2.next),
      (t.m_node2.prev = null),
      (t.m_node2.next = null),
      b2Joint.Destroy(t, this.m_blockAllocator),
      --this.m_jointCount,
      0 == e)
    )
      for (
        var o = i.m_shapeCount < n.m_shapeCount ? i : n, a = o.m_shapeList;
        a;
        a = a.m_next
      )
        a.ResetProxy(this.m_broadPhase);
  },
  GetGroundBody: function () {
    return this.m_groundBody;
  },
  step: new b2TimeStep(),
  Step: function (t, e) {
    var i, n;
    (this.step.dt = t),
      (this.step.iterations = e),
      (this.step.inv_dt = t > 0 ? 1 / t : 0),
      (this.m_positionIterationCount = 0),
      this.m_contactManager.CleanContactList(),
      this.CleanBodyList(),
      this.m_contactManager.Collide();
    var o = new b2Island(
      this.m_bodyCount,
      this.m_contactCount,
      this.m_jointCount,
      this.m_stackAllocator
    );
    for (i = this.m_bodyList; null != i; i = i.m_next)
      i.m_flags &= ~b2Body.e_islandFlag;
    for (var a = this.m_contactList; null != a; a = a.m_next)
      a.m_flags &= ~b2Contact.e_islandFlag;
    for (var r = this.m_jointList; null != r; r = r.m_next) r.m_islandFlag = !1;
    for (
      var s = (this.m_bodyCount, new Array(this.m_bodyCount)), l = 0;
      l < this.m_bodyCount;
      l++
    )
      s[l] = null;
    for (var c = this.m_bodyList; null != c; c = c.m_next)
      if (
        !(
          c.m_flags &
          (b2Body.e_staticFlag |
            b2Body.e_islandFlag |
            b2Body.e_sleepFlag |
            b2Body.e_frozenFlag)
        )
      ) {
        o.Clear();
        var h = 0;
        for (s[h++] = c, c.m_flags |= b2Body.e_islandFlag; h > 0; )
          if (
            ((i = s[--h]),
            o.AddBody(i),
            (i.m_flags &= ~b2Body.e_sleepFlag),
            !(i.m_flags & b2Body.e_staticFlag))
          ) {
            for (var m = i.m_contactList; null != m; m = m.next)
              m.contact.m_flags & b2Contact.e_islandFlag ||
                (o.AddContact(m.contact),
                (m.contact.m_flags |= b2Contact.e_islandFlag),
                (n = m.other),
                n.m_flags & b2Body.e_islandFlag ||
                  ((s[h++] = n), (n.m_flags |= b2Body.e_islandFlag)));
            for (var p = i.m_jointList; null != p; p = p.next)
              1 != p.joint.m_islandFlag &&
                (o.AddJoint(p.joint),
                (p.joint.m_islandFlag = !0),
                (n = p.other),
                n.m_flags & b2Body.e_islandFlag ||
                  ((s[h++] = n), (n.m_flags |= b2Body.e_islandFlag)));
          }
        o.Solve(this.step, this.m_gravity),
          (this.m_positionIterationCount = b2Math.b2Max(
            this.m_positionIterationCount,
            b2Island.m_positionIterationCount
          )),
          this.m_allowSleep && o.UpdateSleep(t);
        for (var u = 0; u < o.m_bodyCount; ++u)
          if (
            ((i = o.m_bodies[u]),
            i.m_flags & b2Body.e_staticFlag &&
              (i.m_flags &= ~b2Body.e_islandFlag),
            i.IsFrozen() && this.m_listener)
          ) {
            var d = this.m_listener.NotifyBoundaryViolated(i);
            d == b2WorldListener.b2_destroyBody &&
              (this.DestroyBody(i), (i = null), (o.m_bodies[u] = null));
          }
      }
    this.m_broadPhase.Commit();
  },
  Query: function (t, e, i) {
    for (
      var n = new Array(), o = this.m_broadPhase.QueryAABB(t, n, i), a = 0;
      o > a;
      ++a
    )
      e[a] = n[a];
    return o;
  },
  GetBodyList: function () {
    return this.m_bodyList;
  },
  GetJointList: function () {
    return this.m_jointList;
  },
  GetContactList: function () {
    return this.m_contactList;
  },
  m_blockAllocator: null,
  m_stackAllocator: null,
  m_broadPhase: null,
  m_contactManager: new b2ContactManager(),
  m_bodyList: null,
  m_contactList: null,
  m_jointList: null,
  m_bodyCount: 0,
  m_contactCount: 0,
  m_jointCount: 0,
  m_bodyDestroyList: null,
  m_gravity: null,
  m_allowSleep: null,
  m_groundBody: null,
  m_listener: null,
  m_filter: null,
  m_positionIterationCount: 0,
}),
  (b2World.s_enablePositionCorrection = 1),
  (b2World.s_enableWarmStarting = 1);
var b2WorldListener = Class.create();
(b2WorldListener.prototype = {
  NotifyJointDestroyed: function () {},
  NotifyBoundaryViolated: function () {
    return b2WorldListener.b2_freezeBody;
  },
  initialize: function () {},
}),
  (b2WorldListener.b2_freezeBody = 0),
  (b2WorldListener.b2_destroyBody = 1);
var b2JointNode = Class.create();
b2JointNode.prototype = {
  other: null,
  joint: null,
  prev: null,
  next: null,
  initialize: function () {},
};
var b2Joint = Class.create();
(b2Joint.prototype = {
  GetType: function () {
    return this.m_type;
  },
  GetAnchor1: function () {
    return null;
  },
  GetAnchor2: function () {
    return null;
  },
  GetReactionForce: function () {
    return null;
  },
  GetReactionTorque: function () {
    return 0;
  },
  GetBody1: function () {
    return this.m_body1;
  },
  GetBody2: function () {
    return this.m_body2;
  },
  GetNext: function () {
    return this.m_next;
  },
  GetUserData: function () {
    return this.m_userData;
  },
  initialize: function (t) {
    (this.m_node1 = new b2JointNode()),
      (this.m_node2 = new b2JointNode()),
      (this.m_type = t.type),
      (this.m_prev = null),
      (this.m_next = null),
      (this.m_body1 = t.body1),
      (this.m_body2 = t.body2),
      (this.m_collideConnected = t.collideConnected),
      (this.m_islandFlag = !1),
      (this.m_userData = t.userData);
  },
  PrepareVelocitySolver: function () {},
  SolveVelocityConstraints: function () {},
  PreparePositionSolver: function () {},
  SolvePositionConstraints: function () {
    return !1;
  },
  m_type: 0,
  m_prev: null,
  m_next: null,
  m_node1: new b2JointNode(),
  m_node2: new b2JointNode(),
  m_body1: null,
  m_body2: null,
  m_islandFlag: null,
  m_collideConnected: null,
  m_userData: null,
}),
  (b2Joint.Create = function (t) {
    var e = null;
    switch (t.type) {
      case b2Joint.e_distanceJoint:
        e = new b2DistanceJoint(t);
        break;
      case b2Joint.e_mouseJoint:
        e = new b2MouseJoint(t);
        break;
      case b2Joint.e_prismaticJoint:
        e = new b2PrismaticJoint(t);
        break;
      case b2Joint.e_revoluteJoint:
        e = new b2RevoluteJoint(t);
        break;
      case b2Joint.e_pulleyJoint:
        e = new b2PulleyJoint(t);
        break;
      case b2Joint.e_gearJoint:
        e = new b2GearJoint(t);
    }
    return e;
  }),
  (b2Joint.Destroy = function () {}),
  (b2Joint.e_unknownJoint = 0),
  (b2Joint.e_revoluteJoint = 1),
  (b2Joint.e_prismaticJoint = 2),
  (b2Joint.e_distanceJoint = 3),
  (b2Joint.e_pulleyJoint = 4),
  (b2Joint.e_mouseJoint = 5),
  (b2Joint.e_gearJoint = 6),
  (b2Joint.e_inactiveLimit = 0),
  (b2Joint.e_atLowerLimit = 1),
  (b2Joint.e_atUpperLimit = 2),
  (b2Joint.e_equalLimits = 3);
var b2JointDef = Class.create();
b2JointDef.prototype = {
  initialize: function () {
    (this.type = b2Joint.e_unknownJoint),
      (this.userData = null),
      (this.body1 = null),
      (this.body2 = null),
      (this.collideConnected = !1);
  },
  type: 0,
  userData: null,
  body1: null,
  body2: null,
  collideConnected: null,
};
var b2DistanceJoint = Class.create();
Object.extend(b2DistanceJoint.prototype, b2Joint.prototype),
  Object.extend(b2DistanceJoint.prototype, {
    initialize: function (t) {
      (this.m_node1 = new b2JointNode()),
        (this.m_node2 = new b2JointNode()),
        (this.m_type = t.type),
        (this.m_prev = null),
        (this.m_next = null),
        (this.m_body1 = t.body1),
        (this.m_body2 = t.body2),
        (this.m_collideConnected = t.collideConnected),
        (this.m_islandFlag = !1),
        (this.m_userData = t.userData),
        (this.m_localAnchor1 = new b2Vec2()),
        (this.m_localAnchor2 = new b2Vec2()),
        (this.m_u = new b2Vec2());
      var e, i, n;
      (e = this.m_body1.m_R),
        (i = t.anchorPoint1.x - this.m_body1.m_position.x),
        (n = t.anchorPoint1.y - this.m_body1.m_position.y),
        (this.m_localAnchor1.x = i * e.col1.x + n * e.col1.y),
        (this.m_localAnchor1.y = i * e.col2.x + n * e.col2.y),
        (e = this.m_body2.m_R),
        (i = t.anchorPoint2.x - this.m_body2.m_position.x),
        (n = t.anchorPoint2.y - this.m_body2.m_position.y),
        (this.m_localAnchor2.x = i * e.col1.x + n * e.col1.y),
        (this.m_localAnchor2.y = i * e.col2.x + n * e.col2.y),
        (i = t.anchorPoint2.x - t.anchorPoint1.x),
        (n = t.anchorPoint2.y - t.anchorPoint1.y),
        (this.m_length = Math.sqrt(i * i + n * n)),
        (this.m_impulse = 0);
    },
    PrepareVelocitySolver: function () {
      var t;
      t = this.m_body1.m_R;
      var e =
          t.col1.x * this.m_localAnchor1.x + t.col2.x * this.m_localAnchor1.y,
        i = t.col1.y * this.m_localAnchor1.x + t.col2.y * this.m_localAnchor1.y;
      t = this.m_body2.m_R;
      var n =
          t.col1.x * this.m_localAnchor2.x + t.col2.x * this.m_localAnchor2.y,
        o = t.col1.y * this.m_localAnchor2.x + t.col2.y * this.m_localAnchor2.y;
      (this.m_u.x =
        this.m_body2.m_position.x + n - this.m_body1.m_position.x - e),
        (this.m_u.y =
          this.m_body2.m_position.y + o - this.m_body1.m_position.y - i);
      var a = Math.sqrt(this.m_u.x * this.m_u.x + this.m_u.y * this.m_u.y);
      a > b2Settings.b2_linearSlop
        ? this.m_u.Multiply(1 / a)
        : this.m_u.SetZero();
      var r = e * this.m_u.y - i * this.m_u.x,
        s = n * this.m_u.y - o * this.m_u.x;
      if (
        ((this.m_mass =
          this.m_body1.m_invMass +
          this.m_body1.m_invI * r * r +
          this.m_body2.m_invMass +
          this.m_body2.m_invI * s * s),
        (this.m_mass = 1 / this.m_mass),
        b2World.s_enableWarmStarting)
      ) {
        var l = this.m_impulse * this.m_u.x,
          c = this.m_impulse * this.m_u.y;
        (this.m_body1.m_linearVelocity.x -= this.m_body1.m_invMass * l),
          (this.m_body1.m_linearVelocity.y -= this.m_body1.m_invMass * c),
          (this.m_body1.m_angularVelocity -=
            this.m_body1.m_invI * (e * c - i * l)),
          (this.m_body2.m_linearVelocity.x += this.m_body2.m_invMass * l),
          (this.m_body2.m_linearVelocity.y += this.m_body2.m_invMass * c),
          (this.m_body2.m_angularVelocity +=
            this.m_body2.m_invI * (n * c - o * l));
      } else this.m_impulse = 0;
    },
    SolveVelocityConstraints: function () {
      var t;
      t = this.m_body1.m_R;
      var e =
          t.col1.x * this.m_localAnchor1.x + t.col2.x * this.m_localAnchor1.y,
        i = t.col1.y * this.m_localAnchor1.x + t.col2.y * this.m_localAnchor1.y;
      t = this.m_body2.m_R;
      var n =
          t.col1.x * this.m_localAnchor2.x + t.col2.x * this.m_localAnchor2.y,
        o = t.col1.y * this.m_localAnchor2.x + t.col2.y * this.m_localAnchor2.y,
        a =
          this.m_body1.m_linearVelocity.x + -this.m_body1.m_angularVelocity * i,
        r =
          this.m_body1.m_linearVelocity.y + this.m_body1.m_angularVelocity * e,
        s =
          this.m_body2.m_linearVelocity.x + -this.m_body2.m_angularVelocity * o,
        l =
          this.m_body2.m_linearVelocity.y + this.m_body2.m_angularVelocity * n,
        c = this.m_u.x * (s - a) + this.m_u.y * (l - r),
        h = -this.m_mass * c;
      this.m_impulse += h;
      var m = h * this.m_u.x,
        p = h * this.m_u.y;
      (this.m_body1.m_linearVelocity.x -= this.m_body1.m_invMass * m),
        (this.m_body1.m_linearVelocity.y -= this.m_body1.m_invMass * p),
        (this.m_body1.m_angularVelocity -=
          this.m_body1.m_invI * (e * p - i * m)),
        (this.m_body2.m_linearVelocity.x += this.m_body2.m_invMass * m),
        (this.m_body2.m_linearVelocity.y += this.m_body2.m_invMass * p),
        (this.m_body2.m_angularVelocity +=
          this.m_body2.m_invI * (n * p - o * m));
    },
    SolvePositionConstraints: function () {
      var t;
      t = this.m_body1.m_R;
      var e =
          t.col1.x * this.m_localAnchor1.x + t.col2.x * this.m_localAnchor1.y,
        i = t.col1.y * this.m_localAnchor1.x + t.col2.y * this.m_localAnchor1.y;
      t = this.m_body2.m_R;
      var n =
          t.col1.x * this.m_localAnchor2.x + t.col2.x * this.m_localAnchor2.y,
        o = t.col1.y * this.m_localAnchor2.x + t.col2.y * this.m_localAnchor2.y,
        a = this.m_body2.m_position.x + n - this.m_body1.m_position.x - e,
        r = this.m_body2.m_position.y + o - this.m_body1.m_position.y - i,
        s = Math.sqrt(a * a + r * r);
      (a /= s), (r /= s);
      var l = s - this.m_length;
      l = b2Math.b2Clamp(
        l,
        -b2Settings.b2_maxLinearCorrection,
        b2Settings.b2_maxLinearCorrection
      );
      var c = -this.m_mass * l;
      this.m_u.Set(a, r);
      var h = c * this.m_u.x,
        m = c * this.m_u.y;
      return (
        (this.m_body1.m_position.x -= this.m_body1.m_invMass * h),
        (this.m_body1.m_position.y -= this.m_body1.m_invMass * m),
        (this.m_body1.m_rotation -= this.m_body1.m_invI * (e * m - i * h)),
        (this.m_body2.m_position.x += this.m_body2.m_invMass * h),
        (this.m_body2.m_position.y += this.m_body2.m_invMass * m),
        (this.m_body2.m_rotation += this.m_body2.m_invI * (n * m - o * h)),
        this.m_body1.m_R.Set(this.m_body1.m_rotation),
        this.m_body2.m_R.Set(this.m_body2.m_rotation),
        b2Math.b2Abs(l) < b2Settings.b2_linearSlop
      );
    },
    GetAnchor1: function () {
      return b2Math.AddVV(
        this.m_body1.m_position,
        b2Math.b2MulMV(this.m_body1.m_R, this.m_localAnchor1)
      );
    },
    GetAnchor2: function () {
      return b2Math.AddVV(
        this.m_body2.m_position,
        b2Math.b2MulMV(this.m_body2.m_R, this.m_localAnchor2)
      );
    },
    GetReactionForce: function (t) {
      var e = new b2Vec2();
      return e.SetV(this.m_u), e.Multiply(this.m_impulse * t), e;
    },
    GetReactionTorque: function () {
      return 0;
    },
    m_localAnchor1: new b2Vec2(),
    m_localAnchor2: new b2Vec2(),
    m_u: new b2Vec2(),
    m_impulse: null,
    m_mass: null,
    m_length: null,
  });
var b2DistanceJointDef = Class.create();
Object.extend(b2DistanceJointDef.prototype, b2JointDef.prototype),
  Object.extend(b2DistanceJointDef.prototype, {
    initialize: function () {
      (this.type = b2Joint.e_unknownJoint),
        (this.userData = null),
        (this.body1 = null),
        (this.body2 = null),
        (this.collideConnected = !1),
        (this.anchorPoint1 = new b2Vec2()),
        (this.anchorPoint2 = new b2Vec2()),
        (this.type = b2Joint.e_distanceJoint);
    },
    anchorPoint1: new b2Vec2(),
    anchorPoint2: new b2Vec2(),
  });
var b2Jacobian = Class.create();
b2Jacobian.prototype = {
  linear1: new b2Vec2(),
  angular1: null,
  linear2: new b2Vec2(),
  angular2: null,
  SetZero: function () {
    this.linear1.SetZero(),
      (this.angular1 = 0),
      this.linear2.SetZero(),
      (this.angular2 = 0);
  },
  Set: function (t, e, i, n) {
    this.linear1.SetV(t),
      (this.angular1 = e),
      this.linear2.SetV(i),
      (this.angular2 = n);
  },
  Compute: function (t, e, i, n) {
    return (
      this.linear1.x * t.x +
      this.linear1.y * t.y +
      this.angular1 * e +
      (this.linear2.x * i.x + this.linear2.y * i.y) +
      this.angular2 * n
    );
  },
  initialize: function () {
    (this.linear1 = new b2Vec2()), (this.linear2 = new b2Vec2());
  },
};
var b2GearJoint = Class.create();
Object.extend(b2GearJoint.prototype, b2Joint.prototype),
  Object.extend(b2GearJoint.prototype, {
    GetAnchor1: function () {
      var t = this.m_body1.m_R;
      return new b2Vec2(
        this.m_body1.m_position.x +
          (t.col1.x * this.m_localAnchor1.x + t.col2.x * this.m_localAnchor1.y),
        this.m_body1.m_position.y +
          (t.col1.y * this.m_localAnchor1.x + t.col2.y * this.m_localAnchor1.y)
      );
    },
    GetAnchor2: function () {
      var t = this.m_body2.m_R;
      return new b2Vec2(
        this.m_body2.m_position.x +
          (t.col1.x * this.m_localAnchor2.x + t.col2.x * this.m_localAnchor2.y),
        this.m_body2.m_position.y +
          (t.col1.y * this.m_localAnchor2.x + t.col2.y * this.m_localAnchor2.y)
      );
    },
    GetReactionForce: function () {
      return new b2Vec2();
    },
    GetReactionTorque: function () {
      return 0;
    },
    GetRatio: function () {
      return this.m_ratio;
    },
    initialize: function (t) {
      (this.m_node1 = new b2JointNode()),
        (this.m_node2 = new b2JointNode()),
        (this.m_type = t.type),
        (this.m_prev = null),
        (this.m_next = null),
        (this.m_body1 = t.body1),
        (this.m_body2 = t.body2),
        (this.m_collideConnected = t.collideConnected),
        (this.m_islandFlag = !1),
        (this.m_userData = t.userData),
        (this.m_groundAnchor1 = new b2Vec2()),
        (this.m_groundAnchor2 = new b2Vec2()),
        (this.m_localAnchor1 = new b2Vec2()),
        (this.m_localAnchor2 = new b2Vec2()),
        (this.m_J = new b2Jacobian()),
        (this.m_revolute1 = null),
        (this.m_prismatic1 = null),
        (this.m_revolute2 = null),
        (this.m_prismatic2 = null);
      var e, i;
      (this.m_ground1 = t.joint1.m_body1),
        (this.m_body1 = t.joint1.m_body2),
        t.joint1.m_type == b2Joint.e_revoluteJoint
          ? ((this.m_revolute1 = t.joint1),
            this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1),
            this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2),
            (e = this.m_revolute1.GetJointAngle()))
          : ((this.m_prismatic1 = t.joint1),
            this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1),
            this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2),
            (e = this.m_prismatic1.GetJointTranslation())),
        (this.m_ground2 = t.joint2.m_body1),
        (this.m_body2 = t.joint2.m_body2),
        t.joint2.m_type == b2Joint.e_revoluteJoint
          ? ((this.m_revolute2 = t.joint2),
            this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1),
            this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2),
            (i = this.m_revolute2.GetJointAngle()))
          : ((this.m_prismatic2 = t.joint2),
            this.m_groundAnchor2.SetV(this.m_prismatic2.m_localAnchor1),
            this.m_localAnchor2.SetV(this.m_prismatic2.m_localAnchor2),
            (i = this.m_prismatic2.GetJointTranslation())),
        (this.m_ratio = t.ratio),
        (this.m_constant = e + this.m_ratio * i),
        (this.m_impulse = 0);
    },
    PrepareVelocitySolver: function () {
      var t,
        e,
        i,
        n,
        o,
        a,
        r,
        s = this.m_ground1,
        l = this.m_ground2,
        c = this.m_body1,
        h = this.m_body2,
        m = 0;
      this.m_J.SetZero(),
        this.m_revolute1
          ? ((this.m_J.angular1 = -1), (m += c.m_invI))
          : ((o = s.m_R),
            (a = this.m_prismatic1.m_localXAxis1),
            (t = o.col1.x * a.x + o.col2.x * a.y),
            (e = o.col1.y * a.x + o.col2.y * a.y),
            (o = c.m_R),
            (i =
              o.col1.x * this.m_localAnchor1.x +
              o.col2.x * this.m_localAnchor1.y),
            (n =
              o.col1.y * this.m_localAnchor1.x +
              o.col2.y * this.m_localAnchor1.y),
            (r = i * e - n * t),
            this.m_J.linear1.Set(-t, -e),
            (this.m_J.angular1 = -r),
            (m += c.m_invMass + c.m_invI * r * r)),
        this.m_revolute2
          ? ((this.m_J.angular2 = -this.m_ratio),
            (m += this.m_ratio * this.m_ratio * h.m_invI))
          : ((o = l.m_R),
            (a = this.m_prismatic2.m_localXAxis1),
            (t = o.col1.x * a.x + o.col2.x * a.y),
            (e = o.col1.y * a.x + o.col2.y * a.y),
            (o = h.m_R),
            (i =
              o.col1.x * this.m_localAnchor2.x +
              o.col2.x * this.m_localAnchor2.y),
            (n =
              o.col1.y * this.m_localAnchor2.x +
              o.col2.y * this.m_localAnchor2.y),
            (r = i * e - n * t),
            this.m_J.linear2.Set(-this.m_ratio * t, -this.m_ratio * e),
            (this.m_J.angular2 = -this.m_ratio * r),
            (m +=
              this.m_ratio * this.m_ratio * (h.m_invMass + h.m_invI * r * r))),
        (this.m_mass = 1 / m),
        (c.m_linearVelocity.x +=
          c.m_invMass * this.m_impulse * this.m_J.linear1.x),
        (c.m_linearVelocity.y +=
          c.m_invMass * this.m_impulse * this.m_J.linear1.y),
        (c.m_angularVelocity += c.m_invI * this.m_impulse * this.m_J.angular1),
        (h.m_linearVelocity.x +=
          h.m_invMass * this.m_impulse * this.m_J.linear2.x),
        (h.m_linearVelocity.y +=
          h.m_invMass * this.m_impulse * this.m_J.linear2.y),
        (h.m_angularVelocity += h.m_invI * this.m_impulse * this.m_J.angular2);
    },
    SolveVelocityConstraints: function () {
      var t = this.m_body1,
        e = this.m_body2,
        i = this.m_J.Compute(
          t.m_linearVelocity,
          t.m_angularVelocity,
          e.m_linearVelocity,
          e.m_angularVelocity
        ),
        n = -this.m_mass * i;
      (this.m_impulse += n),
        (t.m_linearVelocity.x += t.m_invMass * n * this.m_J.linear1.x),
        (t.m_linearVelocity.y += t.m_invMass * n * this.m_J.linear1.y),
        (t.m_angularVelocity += t.m_invI * n * this.m_J.angular1),
        (e.m_linearVelocity.x += e.m_invMass * n * this.m_J.linear2.x),
        (e.m_linearVelocity.y += e.m_invMass * n * this.m_J.linear2.y),
        (e.m_angularVelocity += e.m_invI * n * this.m_J.angular2);
    },
    SolvePositionConstraints: function () {
      var t,
        e,
        i = 0,
        n = this.m_body1,
        o = this.m_body2;
      (t = this.m_revolute1
        ? this.m_revolute1.GetJointAngle()
        : this.m_prismatic1.GetJointTranslation()),
        (e = this.m_revolute2
          ? this.m_revolute2.GetJointAngle()
          : this.m_prismatic2.GetJointTranslation());
      var a = this.m_constant - (t + this.m_ratio * e),
        r = -this.m_mass * a;
      return (
        (n.m_position.x += n.m_invMass * r * this.m_J.linear1.x),
        (n.m_position.y += n.m_invMass * r * this.m_J.linear1.y),
        (n.m_rotation += n.m_invI * r * this.m_J.angular1),
        (o.m_position.x += o.m_invMass * r * this.m_J.linear2.x),
        (o.m_position.y += o.m_invMass * r * this.m_J.linear2.y),
        (o.m_rotation += o.m_invI * r * this.m_J.angular2),
        n.m_R.Set(n.m_rotation),
        o.m_R.Set(o.m_rotation),
        i < b2Settings.b2_linearSlop
      );
    },
    m_ground1: null,
    m_ground2: null,
    m_revolute1: null,
    m_prismatic1: null,
    m_revolute2: null,
    m_prismatic2: null,
    m_groundAnchor1: new b2Vec2(),
    m_groundAnchor2: new b2Vec2(),
    m_localAnchor1: new b2Vec2(),
    m_localAnchor2: new b2Vec2(),
    m_J: new b2Jacobian(),
    m_constant: null,
    m_ratio: null,
    m_mass: null,
    m_impulse: null,
  });
var b2GearJointDef = Class.create();
Object.extend(b2GearJointDef.prototype, b2JointDef.prototype),
  Object.extend(b2GearJointDef.prototype, {
    initialize: function () {
      (this.type = b2Joint.e_gearJoint),
        (this.joint1 = null),
        (this.joint2 = null),
        (this.ratio = 1);
    },
    joint1: null,
    joint2: null,
    ratio: null,
  });
var b2MouseJoint = Class.create();
Object.extend(b2MouseJoint.prototype, b2Joint.prototype),
  Object.extend(b2MouseJoint.prototype, {
    GetAnchor1: function () {
      return this.m_target;
    },
    GetAnchor2: function () {
      var t = b2Math.b2MulMV(this.m_body2.m_R, this.m_localAnchor);
      return t.Add(this.m_body2.m_position), t;
    },
    GetReactionForce: function (t) {
      var e = new b2Vec2();
      return e.SetV(this.m_impulse), e.Multiply(t), e;
    },
    GetReactionTorque: function () {
      return 0;
    },
    SetTarget: function (t) {
      this.m_body2.WakeUp(), (this.m_target = t);
    },
    initialize: function (t) {
      (this.m_node1 = new b2JointNode()),
        (this.m_node2 = new b2JointNode()),
        (this.m_type = t.type),
        (this.m_prev = null),
        (this.m_next = null),
        (this.m_body1 = t.body1),
        (this.m_body2 = t.body2),
        (this.m_collideConnected = t.collideConnected),
        (this.m_islandFlag = !1),
        (this.m_userData = t.userData),
        (this.K = new b2Mat22()),
        (this.K1 = new b2Mat22()),
        (this.K2 = new b2Mat22()),
        (this.m_localAnchor = new b2Vec2()),
        (this.m_target = new b2Vec2()),
        (this.m_impulse = new b2Vec2()),
        (this.m_ptpMass = new b2Mat22()),
        (this.m_C = new b2Vec2()),
        this.m_target.SetV(t.target);
      var e = this.m_target.x - this.m_body2.m_position.x,
        i = this.m_target.y - this.m_body2.m_position.y;
      (this.m_localAnchor.x =
        e * this.m_body2.m_R.col1.x + i * this.m_body2.m_R.col1.y),
        (this.m_localAnchor.y =
          e * this.m_body2.m_R.col2.x + i * this.m_body2.m_R.col2.y),
        (this.m_maxForce = t.maxForce),
        this.m_impulse.SetZero();
      var n = this.m_body2.m_mass,
        o = 2 * b2Settings.b2_pi * t.frequencyHz,
        a = 2 * n * t.dampingRatio * o,
        r = n * o * o;
      (this.m_gamma = 1 / (a + t.timeStep * r)),
        (this.m_beta = (t.timeStep * r) / (a + t.timeStep * r));
    },
    K: new b2Mat22(),
    K1: new b2Mat22(),
    K2: new b2Mat22(),
    PrepareVelocitySolver: function () {
      var t,
        e = this.m_body2;
      t = e.m_R;
      var i = t.col1.x * this.m_localAnchor.x + t.col2.x * this.m_localAnchor.y,
        n = t.col1.y * this.m_localAnchor.x + t.col2.y * this.m_localAnchor.y,
        o = e.m_invMass,
        a = e.m_invI;
      (this.K1.col1.x = o),
        (this.K1.col2.x = 0),
        (this.K1.col1.y = 0),
        (this.K1.col2.y = o),
        (this.K2.col1.x = a * n * n),
        (this.K2.col2.x = -a * i * n),
        (this.K2.col1.y = -a * i * n),
        (this.K2.col2.y = a * i * i),
        this.K.SetM(this.K1),
        this.K.AddM(this.K2),
        (this.K.col1.x += this.m_gamma),
        (this.K.col2.y += this.m_gamma),
        this.K.Invert(this.m_ptpMass),
        (this.m_C.x = e.m_position.x + i - this.m_target.x),
        (this.m_C.y = e.m_position.y + n - this.m_target.y),
        (e.m_angularVelocity *= 0.98);
      var r = this.m_impulse.x,
        s = this.m_impulse.y;
      (e.m_linearVelocity.x += o * r),
        (e.m_linearVelocity.y += o * s),
        (e.m_angularVelocity += a * (i * s - n * r));
    },
    SolveVelocityConstraints: function (t) {
      var e,
        i = this.m_body2;
      e = i.m_R;
      var n = e.col1.x * this.m_localAnchor.x + e.col2.x * this.m_localAnchor.y,
        o = e.col1.y * this.m_localAnchor.x + e.col2.y * this.m_localAnchor.y,
        a = i.m_linearVelocity.x + -i.m_angularVelocity * o,
        r = i.m_linearVelocity.y + i.m_angularVelocity * n;
      e = this.m_ptpMass;
      var s =
          a +
          this.m_beta * t.inv_dt * this.m_C.x +
          this.m_gamma * this.m_impulse.x,
        l =
          r +
          this.m_beta * t.inv_dt * this.m_C.y +
          this.m_gamma * this.m_impulse.y,
        c = -(e.col1.x * s + e.col2.x * l),
        h = -(e.col1.y * s + e.col2.y * l),
        m = this.m_impulse.x,
        p = this.m_impulse.y;
      (this.m_impulse.x += c), (this.m_impulse.y += h);
      var u = this.m_impulse.Length();
      u > t.dt * this.m_maxForce &&
        this.m_impulse.Multiply((t.dt * this.m_maxForce) / u),
        (c = this.m_impulse.x - m),
        (h = this.m_impulse.y - p),
        (i.m_linearVelocity.x += i.m_invMass * c),
        (i.m_linearVelocity.y += i.m_invMass * h),
        (i.m_angularVelocity += i.m_invI * (n * h - o * c));
    },
    SolvePositionConstraints: function () {
      return !0;
    },
    m_localAnchor: new b2Vec2(),
    m_target: new b2Vec2(),
    m_impulse: new b2Vec2(),
    m_ptpMass: new b2Mat22(),
    m_C: new b2Vec2(),
    m_maxForce: null,
    m_beta: null,
    m_gamma: null,
  });
var b2MouseJointDef = Class.create();
Object.extend(b2MouseJointDef.prototype, b2JointDef.prototype),
  Object.extend(b2MouseJointDef.prototype, {
    initialize: function () {
      (this.type = b2Joint.e_unknownJoint),
        (this.userData = null),
        (this.body1 = null),
        (this.body2 = null),
        (this.collideConnected = !1),
        (this.target = new b2Vec2()),
        (this.type = b2Joint.e_mouseJoint),
        (this.maxForce = 0),
        (this.frequencyHz = 5),
        (this.dampingRatio = 0.7),
        (this.timeStep = 1 / 60);
    },
    target: new b2Vec2(),
    maxForce: null,
    frequencyHz: null,
    dampingRatio: null,
    timeStep: null,
  });
var b2PrismaticJoint = Class.create();
Object.extend(b2PrismaticJoint.prototype, b2Joint.prototype),
  Object.extend(b2PrismaticJoint.prototype, {
    GetAnchor1: function () {
      var t = this.m_body1,
        e = new b2Vec2();
      return e.SetV(this.m_localAnchor1), e.MulM(t.m_R), e.Add(t.m_position), e;
    },
    GetAnchor2: function () {
      var t = this.m_body2,
        e = new b2Vec2();
      return e.SetV(this.m_localAnchor2), e.MulM(t.m_R), e.Add(t.m_position), e;
    },
    GetJointTranslation: function () {
      var t,
        e = this.m_body1,
        i = this.m_body2;
      t = e.m_R;
      var n =
          t.col1.x * this.m_localAnchor1.x + t.col2.x * this.m_localAnchor1.y,
        o = t.col1.y * this.m_localAnchor1.x + t.col2.y * this.m_localAnchor1.y;
      t = i.m_R;
      var a =
          t.col1.x * this.m_localAnchor2.x + t.col2.x * this.m_localAnchor2.y,
        r = t.col1.y * this.m_localAnchor2.x + t.col2.y * this.m_localAnchor2.y,
        s = e.m_position.x + n,
        l = e.m_position.y + o,
        c = i.m_position.x + a,
        h = i.m_position.y + r,
        m = c - s,
        p = h - l;
      t = e.m_R;
      var u = t.col1.x * this.m_localXAxis1.x + t.col2.x * this.m_localXAxis1.y,
        d = t.col1.y * this.m_localXAxis1.x + t.col2.y * this.m_localXAxis1.y,
        y = u * m + d * p;
      return y;
    },
    GetJointSpeed: function () {
      var t,
        e = this.m_body1,
        i = this.m_body2;
      t = e.m_R;
      var n =
          t.col1.x * this.m_localAnchor1.x + t.col2.x * this.m_localAnchor1.y,
        o = t.col1.y * this.m_localAnchor1.x + t.col2.y * this.m_localAnchor1.y;
      t = i.m_R;
      var a =
          t.col1.x * this.m_localAnchor2.x + t.col2.x * this.m_localAnchor2.y,
        r = t.col1.y * this.m_localAnchor2.x + t.col2.y * this.m_localAnchor2.y,
        s = e.m_position.x + n,
        l = e.m_position.y + o,
        c = i.m_position.x + a,
        h = i.m_position.y + r,
        m = c - s,
        p = h - l;
      t = e.m_R;
      var u = t.col1.x * this.m_localXAxis1.x + t.col2.x * this.m_localXAxis1.y,
        d = t.col1.y * this.m_localXAxis1.x + t.col2.y * this.m_localXAxis1.y,
        y = e.m_linearVelocity,
        b = i.m_linearVelocity,
        _ = e.m_angularVelocity,
        g = i.m_angularVelocity,
        f =
          m * -_ * d +
          p * _ * u +
          (u * (b.x + -g * r - y.x - -_ * o) + d * (b.y + g * a - y.y - _ * n));
      return f;
    },
    GetMotorForce: function (t) {
      return t * this.m_motorImpulse;
    },
    SetMotorSpeed: function (t) {
      this.m_motorSpeed = t;
    },
    SetMotorForce: function (t) {
      this.m_maxMotorForce = t;
    },
    GetReactionForce: function (t) {
      var e,
        i = t * this.m_limitImpulse;
      e = this.m_body1.m_R;
      var n =
          i *
          (e.col1.x * this.m_localXAxis1.x + e.col2.x * this.m_localXAxis1.y),
        o =
          i *
          (e.col1.y * this.m_localXAxis1.x + e.col2.y * this.m_localXAxis1.y),
        a =
          i *
          (e.col1.x * this.m_localYAxis1.x + e.col2.x * this.m_localYAxis1.y),
        r =
          i *
          (e.col1.y * this.m_localYAxis1.x + e.col2.y * this.m_localYAxis1.y);
      return new b2Vec2(n + a, o + r);
    },
    GetReactionTorque: function (t) {
      return t * this.m_angularImpulse;
    },
    initialize: function (t) {
      (this.m_node1 = new b2JointNode()),
        (this.m_node2 = new b2JointNode()),
        (this.m_type = t.type),
        (this.m_prev = null),
        (this.m_next = null),
        (this.m_body1 = t.body1),
        (this.m_body2 = t.body2),
        (this.m_collideConnected = t.collideConnected),
        (this.m_islandFlag = !1),
        (this.m_userData = t.userData),
        (this.m_localAnchor1 = new b2Vec2()),
        (this.m_localAnchor2 = new b2Vec2()),
        (this.m_localXAxis1 = new b2Vec2()),
        (this.m_localYAxis1 = new b2Vec2()),
        (this.m_linearJacobian = new b2Jacobian()),
        (this.m_motorJacobian = new b2Jacobian());
      var e, i, n;
      (e = this.m_body1.m_R),
        (i = t.anchorPoint.x - this.m_body1.m_position.x),
        (n = t.anchorPoint.y - this.m_body1.m_position.y),
        this.m_localAnchor1.Set(
          i * e.col1.x + n * e.col1.y,
          i * e.col2.x + n * e.col2.y
        ),
        (e = this.m_body2.m_R),
        (i = t.anchorPoint.x - this.m_body2.m_position.x),
        (n = t.anchorPoint.y - this.m_body2.m_position.y),
        this.m_localAnchor2.Set(
          i * e.col1.x + n * e.col1.y,
          i * e.col2.x + n * e.col2.y
        ),
        (e = this.m_body1.m_R),
        (i = t.axis.x),
        (n = t.axis.y),
        this.m_localXAxis1.Set(
          i * e.col1.x + n * e.col1.y,
          i * e.col2.x + n * e.col2.y
        ),
        (this.m_localYAxis1.x = -this.m_localXAxis1.y),
        (this.m_localYAxis1.y = this.m_localXAxis1.x),
        (this.m_initialAngle =
          this.m_body2.m_rotation - this.m_body1.m_rotation),
        this.m_linearJacobian.SetZero(),
        (this.m_linearMass = 0),
        (this.m_linearImpulse = 0),
        (this.m_angularMass = 0),
        (this.m_angularImpulse = 0),
        this.m_motorJacobian.SetZero(),
        (this.m_motorMass = 0),
        (this.m_motorImpulse = 0),
        (this.m_limitImpulse = 0),
        (this.m_limitPositionImpulse = 0),
        (this.m_lowerTranslation = t.lowerTranslation),
        (this.m_upperTranslation = t.upperTranslation),
        (this.m_maxMotorForce = t.motorForce),
        (this.m_motorSpeed = t.motorSpeed),
        (this.m_enableLimit = t.enableLimit),
        (this.m_enableMotor = t.enableMotor);
    },
    PrepareVelocitySolver: function () {
      var t,
        e = this.m_body1,
        i = this.m_body2;
      t = e.m_R;
      var n =
          t.col1.x * this.m_localAnchor1.x + t.col2.x * this.m_localAnchor1.y,
        o = t.col1.y * this.m_localAnchor1.x + t.col2.y * this.m_localAnchor1.y;
      t = i.m_R;
      var a =
          t.col1.x * this.m_localAnchor2.x + t.col2.x * this.m_localAnchor2.y,
        r = t.col1.y * this.m_localAnchor2.x + t.col2.y * this.m_localAnchor2.y,
        s = e.m_invMass,
        l = i.m_invMass,
        c = e.m_invI,
        h = i.m_invI;
      t = e.m_R;
      var m = t.col1.x * this.m_localYAxis1.x + t.col2.x * this.m_localYAxis1.y,
        p = t.col1.y * this.m_localYAxis1.x + t.col2.y * this.m_localYAxis1.y,
        u = i.m_position.x + a - e.m_position.x,
        d = i.m_position.y + r - e.m_position.y;
      if (
        ((this.m_linearJacobian.linear1.x = -m),
        (this.m_linearJacobian.linear1.y = -p),
        (this.m_linearJacobian.linear2.x = m),
        (this.m_linearJacobian.linear2.y = p),
        (this.m_linearJacobian.angular1 = -(u * p - d * m)),
        (this.m_linearJacobian.angular2 = a * p - r * m),
        (this.m_linearMass =
          s +
          c * this.m_linearJacobian.angular1 * this.m_linearJacobian.angular1 +
          l +
          h * this.m_linearJacobian.angular2 * this.m_linearJacobian.angular2),
        (this.m_linearMass = 1 / this.m_linearMass),
        (this.m_angularMass = 1 / (c + h)),
        this.m_enableLimit || this.m_enableMotor)
      ) {
        t = e.m_R;
        var y =
            t.col1.x * this.m_localXAxis1.x + t.col2.x * this.m_localXAxis1.y,
          b = t.col1.y * this.m_localXAxis1.x + t.col2.y * this.m_localXAxis1.y;
        if (
          ((this.m_motorJacobian.linear1.x = -y),
          (this.m_motorJacobian.linear1.y = -b),
          (this.m_motorJacobian.linear2.x = y),
          (this.m_motorJacobian.linear2.y = b),
          (this.m_motorJacobian.angular1 = -(u * b - d * y)),
          (this.m_motorJacobian.angular2 = a * b - r * y),
          (this.m_motorMass =
            s +
            c * this.m_motorJacobian.angular1 * this.m_motorJacobian.angular1 +
            l +
            h * this.m_motorJacobian.angular2 * this.m_motorJacobian.angular2),
          (this.m_motorMass = 1 / this.m_motorMass),
          this.m_enableLimit)
        ) {
          var _ = u - n,
            g = d - o,
            f = y * _ + b * g;
          b2Math.b2Abs(this.m_upperTranslation - this.m_lowerTranslation) <
          2 * b2Settings.b2_linearSlop
            ? (this.m_limitState = b2Joint.e_equalLimits)
            : f <= this.m_lowerTranslation
            ? (this.m_limitState != b2Joint.e_atLowerLimit &&
                (this.m_limitImpulse = 0),
              (this.m_limitState = b2Joint.e_atLowerLimit))
            : f >= this.m_upperTranslation
            ? (this.m_limitState != b2Joint.e_atUpperLimit &&
                (this.m_limitImpulse = 0),
              (this.m_limitState = b2Joint.e_atUpperLimit))
            : ((this.m_limitState = b2Joint.e_inactiveLimit),
              (this.m_limitImpulse = 0));
        }
      }
      if (
        (0 == this.m_enableMotor && (this.m_motorImpulse = 0),
        0 == this.m_enableLimit && (this.m_limitImpulse = 0),
        b2World.s_enableWarmStarting)
      ) {
        var v =
            this.m_linearImpulse * this.m_linearJacobian.linear1.x +
            (this.m_motorImpulse + this.m_limitImpulse) *
              this.m_motorJacobian.linear1.x,
          x =
            this.m_linearImpulse * this.m_linearJacobian.linear1.y +
            (this.m_motorImpulse + this.m_limitImpulse) *
              this.m_motorJacobian.linear1.y,
          S =
            this.m_linearImpulse * this.m_linearJacobian.linear2.x +
            (this.m_motorImpulse + this.m_limitImpulse) *
              this.m_motorJacobian.linear2.x,
          w =
            this.m_linearImpulse * this.m_linearJacobian.linear2.y +
            (this.m_motorImpulse + this.m_limitImpulse) *
              this.m_motorJacobian.linear2.y,
          C =
            this.m_linearImpulse * this.m_linearJacobian.angular1 -
            this.m_angularImpulse +
            (this.m_motorImpulse + this.m_limitImpulse) *
              this.m_motorJacobian.angular1,
          A =
            this.m_linearImpulse * this.m_linearJacobian.angular2 +
            this.m_angularImpulse +
            (this.m_motorImpulse + this.m_limitImpulse) *
              this.m_motorJacobian.angular2;
        (e.m_linearVelocity.x += s * v),
          (e.m_linearVelocity.y += s * x),
          (e.m_angularVelocity += c * C),
          (i.m_linearVelocity.x += l * S),
          (i.m_linearVelocity.y += l * w),
          (i.m_angularVelocity += h * A);
      } else
        (this.m_linearImpulse = 0),
          (this.m_angularImpulse = 0),
          (this.m_limitImpulse = 0),
          (this.m_motorImpulse = 0);
      this.m_limitPositionImpulse = 0;
    },
    SolveVelocityConstraints: function (t) {
      var e,
        i = this.m_body1,
        n = this.m_body2,
        o = i.m_invMass,
        a = n.m_invMass,
        r = i.m_invI,
        s = n.m_invI,
        l = this.m_linearJacobian.Compute(
          i.m_linearVelocity,
          i.m_angularVelocity,
          n.m_linearVelocity,
          n.m_angularVelocity
        ),
        c = -this.m_linearMass * l;
      (this.m_linearImpulse += c),
        (i.m_linearVelocity.x += o * c * this.m_linearJacobian.linear1.x),
        (i.m_linearVelocity.y += o * c * this.m_linearJacobian.linear1.y),
        (i.m_angularVelocity += r * c * this.m_linearJacobian.angular1),
        (n.m_linearVelocity.x += a * c * this.m_linearJacobian.linear2.x),
        (n.m_linearVelocity.y += a * c * this.m_linearJacobian.linear2.y),
        (n.m_angularVelocity += s * c * this.m_linearJacobian.angular2);
      var h = n.m_angularVelocity - i.m_angularVelocity,
        m = -this.m_angularMass * h;
      if (
        ((this.m_angularImpulse += m),
        (i.m_angularVelocity -= r * m),
        (n.m_angularVelocity += s * m),
        this.m_enableMotor && this.m_limitState != b2Joint.e_equalLimits)
      ) {
        var p =
            this.m_motorJacobian.Compute(
              i.m_linearVelocity,
              i.m_angularVelocity,
              n.m_linearVelocity,
              n.m_angularVelocity
            ) - this.m_motorSpeed,
          u = -this.m_motorMass * p,
          d = this.m_motorImpulse;
        (this.m_motorImpulse = b2Math.b2Clamp(
          this.m_motorImpulse + u,
          -t.dt * this.m_maxMotorForce,
          t.dt * this.m_maxMotorForce
        )),
          (u = this.m_motorImpulse - d),
          (i.m_linearVelocity.x += o * u * this.m_motorJacobian.linear1.x),
          (i.m_linearVelocity.y += o * u * this.m_motorJacobian.linear1.y),
          (i.m_angularVelocity += r * u * this.m_motorJacobian.angular1),
          (n.m_linearVelocity.x += a * u * this.m_motorJacobian.linear2.x),
          (n.m_linearVelocity.y += a * u * this.m_motorJacobian.linear2.y),
          (n.m_angularVelocity += s * u * this.m_motorJacobian.angular2);
      }
      if (this.m_enableLimit && this.m_limitState != b2Joint.e_inactiveLimit) {
        var y = this.m_motorJacobian.Compute(
            i.m_linearVelocity,
            i.m_angularVelocity,
            n.m_linearVelocity,
            n.m_angularVelocity
          ),
          b = -this.m_motorMass * y;
        this.m_limitState == b2Joint.e_equalLimits
          ? (this.m_limitImpulse += b)
          : this.m_limitState == b2Joint.e_atLowerLimit
          ? ((e = this.m_limitImpulse),
            (this.m_limitImpulse = b2Math.b2Max(this.m_limitImpulse + b, 0)),
            (b = this.m_limitImpulse - e))
          : this.m_limitState == b2Joint.e_atUpperLimit &&
            ((e = this.m_limitImpulse),
            (this.m_limitImpulse = b2Math.b2Min(this.m_limitImpulse + b, 0)),
            (b = this.m_limitImpulse - e)),
          (i.m_linearVelocity.x += o * b * this.m_motorJacobian.linear1.x),
          (i.m_linearVelocity.y += o * b * this.m_motorJacobian.linear1.y),
          (i.m_angularVelocity += r * b * this.m_motorJacobian.angular1),
          (n.m_linearVelocity.x += a * b * this.m_motorJacobian.linear2.x),
          (n.m_linearVelocity.y += a * b * this.m_motorJacobian.linear2.y),
          (n.m_angularVelocity += s * b * this.m_motorJacobian.angular2);
      }
    },
    SolvePositionConstraints: function () {
      var t,
        e,
        i,
        n = this.m_body1,
        o = this.m_body2,
        a = n.m_invMass,
        r = o.m_invMass,
        s = n.m_invI,
        l = o.m_invI;
      i = n.m_R;
      var c =
          i.col1.x * this.m_localAnchor1.x + i.col2.x * this.m_localAnchor1.y,
        h = i.col1.y * this.m_localAnchor1.x + i.col2.y * this.m_localAnchor1.y;
      i = o.m_R;
      var m =
          i.col1.x * this.m_localAnchor2.x + i.col2.x * this.m_localAnchor2.y,
        p = i.col1.y * this.m_localAnchor2.x + i.col2.y * this.m_localAnchor2.y,
        u = n.m_position.x + c,
        d = n.m_position.y + h,
        y = o.m_position.x + m,
        b = o.m_position.y + p,
        _ = y - u,
        g = b - d;
      i = n.m_R;
      var f = i.col1.x * this.m_localYAxis1.x + i.col2.x * this.m_localYAxis1.y,
        v = i.col1.y * this.m_localYAxis1.x + i.col2.y * this.m_localYAxis1.y,
        x = f * _ + v * g;
      x = b2Math.b2Clamp(
        x,
        -b2Settings.b2_maxLinearCorrection,
        b2Settings.b2_maxLinearCorrection
      );
      var S = -this.m_linearMass * x;
      (n.m_position.x += a * S * this.m_linearJacobian.linear1.x),
        (n.m_position.y += a * S * this.m_linearJacobian.linear1.y),
        (n.m_rotation += s * S * this.m_linearJacobian.angular1),
        (o.m_position.x += r * S * this.m_linearJacobian.linear2.x),
        (o.m_position.y += r * S * this.m_linearJacobian.linear2.y),
        (o.m_rotation += l * S * this.m_linearJacobian.angular2);
      var w = b2Math.b2Abs(x),
        C = o.m_rotation - n.m_rotation - this.m_initialAngle;
      C = b2Math.b2Clamp(
        C,
        -b2Settings.b2_maxAngularCorrection,
        b2Settings.b2_maxAngularCorrection
      );
      var A = -this.m_angularMass * C;
      (n.m_rotation -= n.m_invI * A),
        n.m_R.Set(n.m_rotation),
        (o.m_rotation += o.m_invI * A),
        o.m_R.Set(o.m_rotation);
      var B = b2Math.b2Abs(C);
      if (this.m_enableLimit && this.m_limitState != b2Joint.e_inactiveLimit) {
        (i = n.m_R),
          (c =
            i.col1.x * this.m_localAnchor1.x +
            i.col2.x * this.m_localAnchor1.y),
          (h =
            i.col1.y * this.m_localAnchor1.x +
            i.col2.y * this.m_localAnchor1.y),
          (i = o.m_R),
          (m =
            i.col1.x * this.m_localAnchor2.x +
            i.col2.x * this.m_localAnchor2.y),
          (p =
            i.col1.y * this.m_localAnchor2.x +
            i.col2.y * this.m_localAnchor2.y),
          (u = n.m_position.x + c),
          (d = n.m_position.y + h),
          (y = o.m_position.x + m),
          (b = o.m_position.y + p),
          (_ = y - u),
          (g = b - d),
          (i = n.m_R);
        var M =
            i.col1.x * this.m_localXAxis1.x + i.col2.x * this.m_localXAxis1.y,
          I = i.col1.y * this.m_localXAxis1.x + i.col2.y * this.m_localXAxis1.y,
          T = M * _ + I * g,
          O = 0;
        this.m_limitState == b2Joint.e_equalLimits
          ? ((t = b2Math.b2Clamp(
              T,
              -b2Settings.b2_maxLinearCorrection,
              b2Settings.b2_maxLinearCorrection
            )),
            (O = -this.m_motorMass * t),
            (w = b2Math.b2Max(w, b2Math.b2Abs(C))))
          : this.m_limitState == b2Joint.e_atLowerLimit
          ? ((t = T - this.m_lowerTranslation),
            (w = b2Math.b2Max(w, -t)),
            (t = b2Math.b2Clamp(
              t + b2Settings.b2_linearSlop,
              -b2Settings.b2_maxLinearCorrection,
              0
            )),
            (O = -this.m_motorMass * t),
            (e = this.m_limitPositionImpulse),
            (this.m_limitPositionImpulse = b2Math.b2Max(
              this.m_limitPositionImpulse + O,
              0
            )),
            (O = this.m_limitPositionImpulse - e))
          : this.m_limitState == b2Joint.e_atUpperLimit &&
            ((t = T - this.m_upperTranslation),
            (w = b2Math.b2Max(w, t)),
            (t = b2Math.b2Clamp(
              t - b2Settings.b2_linearSlop,
              0,
              b2Settings.b2_maxLinearCorrection
            )),
            (O = -this.m_motorMass * t),
            (e = this.m_limitPositionImpulse),
            (this.m_limitPositionImpulse = b2Math.b2Min(
              this.m_limitPositionImpulse + O,
              0
            )),
            (O = this.m_limitPositionImpulse - e)),
          (n.m_position.x += a * O * this.m_motorJacobian.linear1.x),
          (n.m_position.y += a * O * this.m_motorJacobian.linear1.y),
          (n.m_rotation += s * O * this.m_motorJacobian.angular1),
          n.m_R.Set(n.m_rotation),
          (o.m_position.x += r * O * this.m_motorJacobian.linear2.x),
          (o.m_position.y += r * O * this.m_motorJacobian.linear2.y),
          (o.m_rotation += l * O * this.m_motorJacobian.angular2),
          o.m_R.Set(o.m_rotation);
      }
      return w <= b2Settings.b2_linearSlop && B <= b2Settings.b2_angularSlop;
    },
    m_localAnchor1: new b2Vec2(),
    m_localAnchor2: new b2Vec2(),
    m_localXAxis1: new b2Vec2(),
    m_localYAxis1: new b2Vec2(),
    m_initialAngle: null,
    m_linearJacobian: new b2Jacobian(),
    m_linearMass: null,
    m_linearImpulse: null,
    m_angularMass: null,
    m_angularImpulse: null,
    m_motorJacobian: new b2Jacobian(),
    m_motorMass: null,
    m_motorImpulse: null,
    m_limitImpulse: null,
    m_limitPositionImpulse: null,
    m_lowerTranslation: null,
    m_upperTranslation: null,
    m_maxMotorForce: null,
    m_motorSpeed: null,
    m_enableLimit: null,
    m_enableMotor: null,
    m_limitState: 0,
  });
var b2PrismaticJointDef = Class.create();
Object.extend(b2PrismaticJointDef.prototype, b2JointDef.prototype),
  Object.extend(b2PrismaticJointDef.prototype, {
    initialize: function () {
      (this.type = b2Joint.e_unknownJoint),
        (this.userData = null),
        (this.body1 = null),
        (this.body2 = null),
        (this.collideConnected = !1),
        (this.type = b2Joint.e_prismaticJoint),
        (this.anchorPoint = new b2Vec2(0, 0)),
        (this.axis = new b2Vec2(0, 0)),
        (this.lowerTranslation = 0),
        (this.upperTranslation = 0),
        (this.motorForce = 0),
        (this.motorSpeed = 0),
        (this.enableLimit = !1),
        (this.enableMotor = !1);
    },
    anchorPoint: null,
    axis: null,
    lowerTranslation: null,
    upperTranslation: null,
    motorForce: null,
    motorSpeed: null,
    enableLimit: null,
    enableMotor: null,
  });
var b2PulleyJoint = Class.create();
Object.extend(b2PulleyJoint.prototype, b2Joint.prototype),
  Object.extend(b2PulleyJoint.prototype, {
    GetAnchor1: function () {
      var t = this.m_body1.m_R;
      return new b2Vec2(
        this.m_body1.m_position.x +
          (t.col1.x * this.m_localAnchor1.x + t.col2.x * this.m_localAnchor1.y),
        this.m_body1.m_position.y +
          (t.col1.y * this.m_localAnchor1.x + t.col2.y * this.m_localAnchor1.y)
      );
    },
    GetAnchor2: function () {
      var t = this.m_body2.m_R;
      return new b2Vec2(
        this.m_body2.m_position.x +
          (t.col1.x * this.m_localAnchor2.x + t.col2.x * this.m_localAnchor2.y),
        this.m_body2.m_position.y +
          (t.col1.y * this.m_localAnchor2.x + t.col2.y * this.m_localAnchor2.y)
      );
    },
    GetGroundPoint1: function () {
      return new b2Vec2(
        this.m_ground.m_position.x + this.m_groundAnchor1.x,
        this.m_ground.m_position.y + this.m_groundAnchor1.y
      );
    },
    GetGroundPoint2: function () {
      return new b2Vec2(
        this.m_ground.m_position.x + this.m_groundAnchor2.x,
        this.m_ground.m_position.y + this.m_groundAnchor2.y
      );
    },
    GetReactionForce: function () {
      return new b2Vec2();
    },
    GetReactionTorque: function () {
      return 0;
    },
    GetLength1: function () {
      var t;
      t = this.m_body1.m_R;
      var e =
          this.m_body1.m_position.x +
          (t.col1.x * this.m_localAnchor1.x + t.col2.x * this.m_localAnchor1.y),
        i =
          this.m_body1.m_position.y +
          (t.col1.y * this.m_localAnchor1.x + t.col2.y * this.m_localAnchor1.y),
        n = e - (this.m_ground.m_position.x + this.m_groundAnchor1.x),
        o = i - (this.m_ground.m_position.y + this.m_groundAnchor1.y);
      return Math.sqrt(n * n + o * o);
    },
    GetLength2: function () {
      var t;
      t = this.m_body2.m_R;
      var e =
          this.m_body2.m_position.x +
          (t.col1.x * this.m_localAnchor2.x + t.col2.x * this.m_localAnchor2.y),
        i =
          this.m_body2.m_position.y +
          (t.col1.y * this.m_localAnchor2.x + t.col2.y * this.m_localAnchor2.y),
        n = e - (this.m_ground.m_position.x + this.m_groundAnchor2.x),
        o = i - (this.m_ground.m_position.y + this.m_groundAnchor2.y);
      return Math.sqrt(n * n + o * o);
    },
    GetRatio: function () {
      return this.m_ratio;
    },
    initialize: function (t) {
      (this.m_node1 = new b2JointNode()),
        (this.m_node2 = new b2JointNode()),
        (this.m_type = t.type),
        (this.m_prev = null),
        (this.m_next = null),
        (this.m_body1 = t.body1),
        (this.m_body2 = t.body2),
        (this.m_collideConnected = t.collideConnected),
        (this.m_islandFlag = !1),
        (this.m_userData = t.userData),
        (this.m_groundAnchor1 = new b2Vec2()),
        (this.m_groundAnchor2 = new b2Vec2()),
        (this.m_localAnchor1 = new b2Vec2()),
        (this.m_localAnchor2 = new b2Vec2()),
        (this.m_u1 = new b2Vec2()),
        (this.m_u2 = new b2Vec2());
      var e, i, n;
      (this.m_ground = this.m_body1.m_world.m_groundBody),
        (this.m_groundAnchor1.x =
          t.groundPoint1.x - this.m_ground.m_position.x),
        (this.m_groundAnchor1.y =
          t.groundPoint1.y - this.m_ground.m_position.y),
        (this.m_groundAnchor2.x =
          t.groundPoint2.x - this.m_ground.m_position.x),
        (this.m_groundAnchor2.y =
          t.groundPoint2.y - this.m_ground.m_position.y),
        (e = this.m_body1.m_R),
        (i = t.anchorPoint1.x - this.m_body1.m_position.x),
        (n = t.anchorPoint1.y - this.m_body1.m_position.y),
        (this.m_localAnchor1.x = i * e.col1.x + n * e.col1.y),
        (this.m_localAnchor1.y = i * e.col2.x + n * e.col2.y),
        (e = this.m_body2.m_R),
        (i = t.anchorPoint2.x - this.m_body2.m_position.x),
        (n = t.anchorPoint2.y - this.m_body2.m_position.y),
        (this.m_localAnchor2.x = i * e.col1.x + n * e.col1.y),
        (this.m_localAnchor2.y = i * e.col2.x + n * e.col2.y),
        (this.m_ratio = t.ratio),
        (i = t.groundPoint1.x - t.anchorPoint1.x),
        (n = t.groundPoint1.y - t.anchorPoint1.y);
      var o = Math.sqrt(i * i + n * n);
      (i = t.groundPoint2.x - t.anchorPoint2.x),
        (n = t.groundPoint2.y - t.anchorPoint2.y);
      var a = Math.sqrt(i * i + n * n),
        r = b2Math.b2Max(0.5 * b2PulleyJoint.b2_minPulleyLength, o),
        s = b2Math.b2Max(0.5 * b2PulleyJoint.b2_minPulleyLength, a);
      (this.m_constant = r + this.m_ratio * s),
        (this.m_maxLength1 = b2Math.b2Clamp(
          t.maxLength1,
          r,
          this.m_constant - this.m_ratio * b2PulleyJoint.b2_minPulleyLength
        )),
        (this.m_maxLength2 = b2Math.b2Clamp(
          t.maxLength2,
          s,
          (this.m_constant - b2PulleyJoint.b2_minPulleyLength) / this.m_ratio
        )),
        (this.m_pulleyImpulse = 0),
        (this.m_limitImpulse1 = 0),
        (this.m_limitImpulse2 = 0);
    },
    PrepareVelocitySolver: function () {
      var t,
        e = this.m_body1,
        i = this.m_body2;
      t = e.m_R;
      var n =
          t.col1.x * this.m_localAnchor1.x + t.col2.x * this.m_localAnchor1.y,
        o = t.col1.y * this.m_localAnchor1.x + t.col2.y * this.m_localAnchor1.y;
      t = i.m_R;
      var a =
          t.col1.x * this.m_localAnchor2.x + t.col2.x * this.m_localAnchor2.y,
        r = t.col1.y * this.m_localAnchor2.x + t.col2.y * this.m_localAnchor2.y,
        s = e.m_position.x + n,
        l = e.m_position.y + o,
        c = i.m_position.x + a,
        h = i.m_position.y + r,
        m = this.m_ground.m_position.x + this.m_groundAnchor1.x,
        p = this.m_ground.m_position.y + this.m_groundAnchor1.y,
        u = this.m_ground.m_position.x + this.m_groundAnchor2.x,
        d = this.m_ground.m_position.y + this.m_groundAnchor2.y;
      this.m_u1.Set(s - m, l - p), this.m_u2.Set(c - u, h - d);
      var y = this.m_u1.Length(),
        b = this.m_u2.Length();
      y > b2Settings.b2_linearSlop
        ? this.m_u1.Multiply(1 / y)
        : this.m_u1.SetZero(),
        b > b2Settings.b2_linearSlop
          ? this.m_u2.Multiply(1 / b)
          : this.m_u2.SetZero(),
        y < this.m_maxLength1
          ? ((this.m_limitState1 = b2Joint.e_inactiveLimit),
            (this.m_limitImpulse1 = 0))
          : ((this.m_limitState1 = b2Joint.e_atUpperLimit),
            (this.m_limitPositionImpulse1 = 0)),
        b < this.m_maxLength2
          ? ((this.m_limitState2 = b2Joint.e_inactiveLimit),
            (this.m_limitImpulse2 = 0))
          : ((this.m_limitState2 = b2Joint.e_atUpperLimit),
            (this.m_limitPositionImpulse2 = 0));
      var _ = n * this.m_u1.y - o * this.m_u1.x,
        g = a * this.m_u2.y - r * this.m_u2.x;
      (this.m_limitMass1 = e.m_invMass + e.m_invI * _ * _),
        (this.m_limitMass2 = i.m_invMass + i.m_invI * g * g),
        (this.m_pulleyMass =
          this.m_limitMass1 + this.m_ratio * this.m_ratio * this.m_limitMass2),
        (this.m_limitMass1 = 1 / this.m_limitMass1),
        (this.m_limitMass2 = 1 / this.m_limitMass2),
        (this.m_pulleyMass = 1 / this.m_pulleyMass);
      var f = (-this.m_pulleyImpulse - this.m_limitImpulse1) * this.m_u1.x,
        v = (-this.m_pulleyImpulse - this.m_limitImpulse1) * this.m_u1.y,
        x =
          (-this.m_ratio * this.m_pulleyImpulse - this.m_limitImpulse2) *
          this.m_u2.x,
        S =
          (-this.m_ratio * this.m_pulleyImpulse - this.m_limitImpulse2) *
          this.m_u2.y;
      (e.m_linearVelocity.x += e.m_invMass * f),
        (e.m_linearVelocity.y += e.m_invMass * v),
        (e.m_angularVelocity += e.m_invI * (n * v - o * f)),
        (i.m_linearVelocity.x += i.m_invMass * x),
        (i.m_linearVelocity.y += i.m_invMass * S),
        (i.m_angularVelocity += i.m_invI * (a * S - r * x));
    },
    SolveVelocityConstraints: function () {
      var t,
        e = this.m_body1,
        i = this.m_body2;
      t = e.m_R;
      var n =
          t.col1.x * this.m_localAnchor1.x + t.col2.x * this.m_localAnchor1.y,
        o = t.col1.y * this.m_localAnchor1.x + t.col2.y * this.m_localAnchor1.y;
      t = i.m_R;
      var a,
        r,
        s,
        l,
        c,
        h,
        m,
        p,
        u,
        d,
        y,
        b = t.col1.x * this.m_localAnchor2.x + t.col2.x * this.m_localAnchor2.y,
        _ = t.col1.y * this.m_localAnchor2.x + t.col2.y * this.m_localAnchor2.y;
      (a = e.m_linearVelocity.x + -e.m_angularVelocity * o),
        (r = e.m_linearVelocity.y + e.m_angularVelocity * n),
        (s = i.m_linearVelocity.x + -i.m_angularVelocity * _),
        (l = i.m_linearVelocity.y + i.m_angularVelocity * b),
        (u =
          -(this.m_u1.x * a + this.m_u1.y * r) -
          this.m_ratio * (this.m_u2.x * s + this.m_u2.y * l)),
        (d = -this.m_pulleyMass * u),
        (this.m_pulleyImpulse += d),
        (c = -d * this.m_u1.x),
        (h = -d * this.m_u1.y),
        (m = -this.m_ratio * d * this.m_u2.x),
        (p = -this.m_ratio * d * this.m_u2.y),
        (e.m_linearVelocity.x += e.m_invMass * c),
        (e.m_linearVelocity.y += e.m_invMass * h),
        (e.m_angularVelocity += e.m_invI * (n * h - o * c)),
        (i.m_linearVelocity.x += i.m_invMass * m),
        (i.m_linearVelocity.y += i.m_invMass * p),
        (i.m_angularVelocity += i.m_invI * (b * p - _ * m)),
        this.m_limitState1 == b2Joint.e_atUpperLimit &&
          ((a = e.m_linearVelocity.x + -e.m_angularVelocity * o),
          (r = e.m_linearVelocity.y + e.m_angularVelocity * n),
          (u = -(this.m_u1.x * a + this.m_u1.y * r)),
          (d = -this.m_limitMass1 * u),
          (y = this.m_limitImpulse1),
          (this.m_limitImpulse1 = b2Math.b2Max(0, this.m_limitImpulse1 + d)),
          (d = this.m_limitImpulse1 - y),
          (c = -d * this.m_u1.x),
          (h = -d * this.m_u1.y),
          (e.m_linearVelocity.x += e.m_invMass * c),
          (e.m_linearVelocity.y += e.m_invMass * h),
          (e.m_angularVelocity += e.m_invI * (n * h - o * c))),
        this.m_limitState2 == b2Joint.e_atUpperLimit &&
          ((s = i.m_linearVelocity.x + -i.m_angularVelocity * _),
          (l = i.m_linearVelocity.y + i.m_angularVelocity * b),
          (u = -(this.m_u2.x * s + this.m_u2.y * l)),
          (d = -this.m_limitMass2 * u),
          (y = this.m_limitImpulse2),
          (this.m_limitImpulse2 = b2Math.b2Max(0, this.m_limitImpulse2 + d)),
          (d = this.m_limitImpulse2 - y),
          (m = -d * this.m_u2.x),
          (p = -d * this.m_u2.y),
          (i.m_linearVelocity.x += i.m_invMass * m),
          (i.m_linearVelocity.y += i.m_invMass * p),
          (i.m_angularVelocity += i.m_invI * (b * p - _ * m)));
    },
    SolvePositionConstraints: function () {
      var t,
        e,
        i,
        n,
        o,
        a,
        r,
        s,
        l,
        c,
        h,
        m,
        p,
        u,
        d = this.m_body1,
        y = this.m_body2,
        b = this.m_ground.m_position.x + this.m_groundAnchor1.x,
        _ = this.m_ground.m_position.y + this.m_groundAnchor1.y,
        g = this.m_ground.m_position.x + this.m_groundAnchor2.x,
        f = this.m_ground.m_position.y + this.m_groundAnchor2.y,
        v = 0;
      return (
        (t = d.m_R),
        (e =
          t.col1.x * this.m_localAnchor1.x + t.col2.x * this.m_localAnchor1.y),
        (i =
          t.col1.y * this.m_localAnchor1.x + t.col2.y * this.m_localAnchor1.y),
        (t = y.m_R),
        (n =
          t.col1.x * this.m_localAnchor2.x + t.col2.x * this.m_localAnchor2.y),
        (o =
          t.col1.y * this.m_localAnchor2.x + t.col2.y * this.m_localAnchor2.y),
        (a = d.m_position.x + e),
        (r = d.m_position.y + i),
        (s = y.m_position.x + n),
        (l = y.m_position.y + o),
        this.m_u1.Set(a - b, r - _),
        this.m_u2.Set(s - g, l - f),
        (c = this.m_u1.Length()),
        (h = this.m_u2.Length()),
        c > b2Settings.b2_linearSlop
          ? this.m_u1.Multiply(1 / c)
          : this.m_u1.SetZero(),
        h > b2Settings.b2_linearSlop
          ? this.m_u2.Multiply(1 / h)
          : this.m_u2.SetZero(),
        (m = this.m_constant - c - this.m_ratio * h),
        (v = b2Math.b2Max(v, Math.abs(m))),
        (m = b2Math.b2Clamp(
          m,
          -b2Settings.b2_maxLinearCorrection,
          b2Settings.b2_maxLinearCorrection
        )),
        (p = -this.m_pulleyMass * m),
        (a = -p * this.m_u1.x),
        (r = -p * this.m_u1.y),
        (s = -this.m_ratio * p * this.m_u2.x),
        (l = -this.m_ratio * p * this.m_u2.y),
        (d.m_position.x += d.m_invMass * a),
        (d.m_position.y += d.m_invMass * r),
        (d.m_rotation += d.m_invI * (e * r - i * a)),
        (y.m_position.x += y.m_invMass * s),
        (y.m_position.y += y.m_invMass * l),
        (y.m_rotation += y.m_invI * (n * l - o * s)),
        d.m_R.Set(d.m_rotation),
        y.m_R.Set(y.m_rotation),
        this.m_limitState1 == b2Joint.e_atUpperLimit &&
          ((t = d.m_R),
          (e =
            t.col1.x * this.m_localAnchor1.x +
            t.col2.x * this.m_localAnchor1.y),
          (i =
            t.col1.y * this.m_localAnchor1.x +
            t.col2.y * this.m_localAnchor1.y),
          (a = d.m_position.x + e),
          (r = d.m_position.y + i),
          this.m_u1.Set(a - b, r - _),
          (c = this.m_u1.Length()),
          c > b2Settings.b2_linearSlop
            ? ((this.m_u1.x *= 1 / c), (this.m_u1.y *= 1 / c))
            : this.m_u1.SetZero(),
          (m = this.m_maxLength1 - c),
          (v = b2Math.b2Max(v, -m)),
          (m = b2Math.b2Clamp(
            m + b2Settings.b2_linearSlop,
            -b2Settings.b2_maxLinearCorrection,
            0
          )),
          (p = -this.m_limitMass1 * m),
          (u = this.m_limitPositionImpulse1),
          (this.m_limitPositionImpulse1 = b2Math.b2Max(
            0,
            this.m_limitPositionImpulse1 + p
          )),
          (p = this.m_limitPositionImpulse1 - u),
          (a = -p * this.m_u1.x),
          (r = -p * this.m_u1.y),
          (d.m_position.x += d.m_invMass * a),
          (d.m_position.y += d.m_invMass * r),
          (d.m_rotation += d.m_invI * (e * r - i * a)),
          d.m_R.Set(d.m_rotation)),
        this.m_limitState2 == b2Joint.e_atUpperLimit &&
          ((t = y.m_R),
          (n =
            t.col1.x * this.m_localAnchor2.x +
            t.col2.x * this.m_localAnchor2.y),
          (o =
            t.col1.y * this.m_localAnchor2.x +
            t.col2.y * this.m_localAnchor2.y),
          (s = y.m_position.x + n),
          (l = y.m_position.y + o),
          this.m_u2.Set(s - g, l - f),
          (h = this.m_u2.Length()),
          h > b2Settings.b2_linearSlop
            ? ((this.m_u2.x *= 1 / h), (this.m_u2.y *= 1 / h))
            : this.m_u2.SetZero(),
          (m = this.m_maxLength2 - h),
          (v = b2Math.b2Max(v, -m)),
          (m = b2Math.b2Clamp(
            m + b2Settings.b2_linearSlop,
            -b2Settings.b2_maxLinearCorrection,
            0
          )),
          (p = -this.m_limitMass2 * m),
          (u = this.m_limitPositionImpulse2),
          (this.m_limitPositionImpulse2 = b2Math.b2Max(
            0,
            this.m_limitPositionImpulse2 + p
          )),
          (p = this.m_limitPositionImpulse2 - u),
          (s = -p * this.m_u2.x),
          (l = -p * this.m_u2.y),
          (y.m_position.x += y.m_invMass * s),
          (y.m_position.y += y.m_invMass * l),
          (y.m_rotation += y.m_invI * (n * l - o * s)),
          y.m_R.Set(y.m_rotation)),
        v < b2Settings.b2_linearSlop
      );
    },
    m_ground: null,
    m_groundAnchor1: new b2Vec2(),
    m_groundAnchor2: new b2Vec2(),
    m_localAnchor1: new b2Vec2(),
    m_localAnchor2: new b2Vec2(),
    m_u1: new b2Vec2(),
    m_u2: new b2Vec2(),
    m_constant: null,
    m_ratio: null,
    m_maxLength1: null,
    m_maxLength2: null,
    m_pulleyMass: null,
    m_limitMass1: null,
    m_limitMass2: null,
    m_pulleyImpulse: null,
    m_limitImpulse1: null,
    m_limitImpulse2: null,
    m_limitPositionImpulse1: null,
    m_limitPositionImpulse2: null,
    m_limitState1: 0,
    m_limitState2: 0,
  }),
  (b2PulleyJoint.b2_minPulleyLength = b2Settings.b2_lengthUnitsPerMeter);
var b2PulleyJointDef = Class.create();
Object.extend(b2PulleyJointDef.prototype, b2JointDef.prototype),
  Object.extend(b2PulleyJointDef.prototype, {
    initialize: function () {
      (this.type = b2Joint.e_unknownJoint),
        (this.userData = null),
        (this.body1 = null),
        (this.body2 = null),
        (this.collideConnected = !1),
        (this.groundPoint1 = new b2Vec2()),
        (this.groundPoint2 = new b2Vec2()),
        (this.anchorPoint1 = new b2Vec2()),
        (this.anchorPoint2 = new b2Vec2()),
        (this.type = b2Joint.e_pulleyJoint),
        this.groundPoint1.Set(-1, 1),
        this.groundPoint2.Set(1, 1),
        this.anchorPoint1.Set(-1, 0),
        this.anchorPoint2.Set(1, 0),
        (this.maxLength1 = 0.5 * b2PulleyJoint.b2_minPulleyLength),
        (this.maxLength2 = 0.5 * b2PulleyJoint.b2_minPulleyLength),
        (this.ratio = 1),
        (this.collideConnected = !0);
    },
    groundPoint1: new b2Vec2(),
    groundPoint2: new b2Vec2(),
    anchorPoint1: new b2Vec2(),
    anchorPoint2: new b2Vec2(),
    maxLength1: null,
    maxLength2: null,
    ratio: null,
  });
var b2RevoluteJoint = Class.create();
Object.extend(b2RevoluteJoint.prototype, b2Joint.prototype),
  Object.extend(b2RevoluteJoint.prototype, {
    GetAnchor1: function () {
      var t = this.m_body1.m_R;
      return new b2Vec2(
        this.m_body1.m_position.x +
          (t.col1.x * this.m_localAnchor1.x + t.col2.x * this.m_localAnchor1.y),
        this.m_body1.m_position.y +
          (t.col1.y * this.m_localAnchor1.x + t.col2.y * this.m_localAnchor1.y)
      );
    },
    GetAnchor2: function () {
      var t = this.m_body2.m_R;
      return new b2Vec2(
        this.m_body2.m_position.x +
          (t.col1.x * this.m_localAnchor2.x + t.col2.x * this.m_localAnchor2.y),
        this.m_body2.m_position.y +
          (t.col1.y * this.m_localAnchor2.x + t.col2.y * this.m_localAnchor2.y)
      );
    },
    GetJointAngle: function () {
      return this.m_body2.m_rotation - this.m_body1.m_rotation;
    },
    GetJointSpeed: function () {
      return this.m_body2.m_angularVelocity - this.m_body1.m_angularVelocity;
    },
    GetMotorTorque: function (t) {
      return t * this.m_motorImpulse;
    },
    SetMotorSpeed: function (t) {
      this.m_motorSpeed = t;
    },
    SetMotorTorque: function (t) {
      this.m_maxMotorTorque = t;
    },
    GetReactionForce: function (t) {
      var e = this.m_ptpImpulse.Copy();
      return e.Multiply(t), e;
    },
    GetReactionTorque: function (t) {
      return t * this.m_limitImpulse;
    },
    initialize: function (t) {
      (this.m_node1 = new b2JointNode()),
        (this.m_node2 = new b2JointNode()),
        (this.m_type = t.type),
        (this.m_prev = null),
        (this.m_next = null),
        (this.m_body1 = t.body1),
        (this.m_body2 = t.body2),
        (this.m_collideConnected = t.collideConnected),
        (this.m_islandFlag = !1),
        (this.m_userData = t.userData),
        (this.K = new b2Mat22()),
        (this.K1 = new b2Mat22()),
        (this.K2 = new b2Mat22()),
        (this.K3 = new b2Mat22()),
        (this.m_localAnchor1 = new b2Vec2()),
        (this.m_localAnchor2 = new b2Vec2()),
        (this.m_ptpImpulse = new b2Vec2()),
        (this.m_ptpMass = new b2Mat22());
      var e, i, n;
      (e = this.m_body1.m_R),
        (i = t.anchorPoint.x - this.m_body1.m_position.x),
        (n = t.anchorPoint.y - this.m_body1.m_position.y),
        (this.m_localAnchor1.x = i * e.col1.x + n * e.col1.y),
        (this.m_localAnchor1.y = i * e.col2.x + n * e.col2.y),
        (e = this.m_body2.m_R),
        (i = t.anchorPoint.x - this.m_body2.m_position.x),
        (n = t.anchorPoint.y - this.m_body2.m_position.y),
        (this.m_localAnchor2.x = i * e.col1.x + n * e.col1.y),
        (this.m_localAnchor2.y = i * e.col2.x + n * e.col2.y),
        (this.m_intialAngle =
          this.m_body2.m_rotation - this.m_body1.m_rotation),
        this.m_ptpImpulse.Set(0, 0),
        (this.m_motorImpulse = 0),
        (this.m_limitImpulse = 0),
        (this.m_limitPositionImpulse = 0),
        (this.m_lowerAngle = t.lowerAngle),
        (this.m_upperAngle = t.upperAngle),
        (this.m_maxMotorTorque = t.motorTorque),
        (this.m_motorSpeed = t.motorSpeed),
        (this.m_enableLimit = t.enableLimit),
        (this.m_enableMotor = t.enableMotor);
    },
    K: new b2Mat22(),
    K1: new b2Mat22(),
    K2: new b2Mat22(),
    K3: new b2Mat22(),
    PrepareVelocitySolver: function () {
      var t,
        e = this.m_body1,
        i = this.m_body2;
      t = e.m_R;
      var n =
          t.col1.x * this.m_localAnchor1.x + t.col2.x * this.m_localAnchor1.y,
        o = t.col1.y * this.m_localAnchor1.x + t.col2.y * this.m_localAnchor1.y;
      t = i.m_R;
      var a =
          t.col1.x * this.m_localAnchor2.x + t.col2.x * this.m_localAnchor2.y,
        r = t.col1.y * this.m_localAnchor2.x + t.col2.y * this.m_localAnchor2.y,
        s = e.m_invMass,
        l = i.m_invMass,
        c = e.m_invI,
        h = i.m_invI;
      if (
        ((this.K1.col1.x = s + l),
        (this.K1.col2.x = 0),
        (this.K1.col1.y = 0),
        (this.K1.col2.y = s + l),
        (this.K2.col1.x = c * o * o),
        (this.K2.col2.x = -c * n * o),
        (this.K2.col1.y = -c * n * o),
        (this.K2.col2.y = c * n * n),
        (this.K3.col1.x = h * r * r),
        (this.K3.col2.x = -h * a * r),
        (this.K3.col1.y = -h * a * r),
        (this.K3.col2.y = h * a * a),
        this.K.SetM(this.K1),
        this.K.AddM(this.K2),
        this.K.AddM(this.K3),
        this.K.Invert(this.m_ptpMass),
        (this.m_motorMass = 1 / (c + h)),
        0 == this.m_enableMotor && (this.m_motorImpulse = 0),
        this.m_enableLimit)
      ) {
        var m = i.m_rotation - e.m_rotation - this.m_intialAngle;
        b2Math.b2Abs(this.m_upperAngle - this.m_lowerAngle) <
        2 * b2Settings.b2_angularSlop
          ? (this.m_limitState = b2Joint.e_equalLimits)
          : m <= this.m_lowerAngle
          ? (this.m_limitState != b2Joint.e_atLowerLimit &&
              (this.m_limitImpulse = 0),
            (this.m_limitState = b2Joint.e_atLowerLimit))
          : m >= this.m_upperAngle
          ? (this.m_limitState != b2Joint.e_atUpperLimit &&
              (this.m_limitImpulse = 0),
            (this.m_limitState = b2Joint.e_atUpperLimit))
          : ((this.m_limitState = b2Joint.e_inactiveLimit),
            (this.m_limitImpulse = 0));
      } else this.m_limitImpulse = 0;
      b2World.s_enableWarmStarting
        ? ((e.m_linearVelocity.x -= s * this.m_ptpImpulse.x),
          (e.m_linearVelocity.y -= s * this.m_ptpImpulse.y),
          (e.m_angularVelocity -=
            c *
            (n * this.m_ptpImpulse.y -
              o * this.m_ptpImpulse.x +
              this.m_motorImpulse +
              this.m_limitImpulse)),
          (i.m_linearVelocity.x += l * this.m_ptpImpulse.x),
          (i.m_linearVelocity.y += l * this.m_ptpImpulse.y),
          (i.m_angularVelocity +=
            h *
            (a * this.m_ptpImpulse.y -
              r * this.m_ptpImpulse.x +
              this.m_motorImpulse +
              this.m_limitImpulse)))
        : (this.m_ptpImpulse.SetZero(),
          (this.m_motorImpulse = 0),
          (this.m_limitImpulse = 0)),
        (this.m_limitPositionImpulse = 0);
    },
    SolveVelocityConstraints: function (t) {
      var e,
        i = this.m_body1,
        n = this.m_body2;
      e = i.m_R;
      var o =
          e.col1.x * this.m_localAnchor1.x + e.col2.x * this.m_localAnchor1.y,
        a = e.col1.y * this.m_localAnchor1.x + e.col2.y * this.m_localAnchor1.y;
      e = n.m_R;
      var r,
        s = e.col1.x * this.m_localAnchor2.x + e.col2.x * this.m_localAnchor2.y,
        l = e.col1.y * this.m_localAnchor2.x + e.col2.y * this.m_localAnchor2.y,
        c =
          n.m_linearVelocity.x +
          -n.m_angularVelocity * l -
          i.m_linearVelocity.x -
          -i.m_angularVelocity * a,
        h =
          n.m_linearVelocity.y +
          n.m_angularVelocity * s -
          i.m_linearVelocity.y -
          i.m_angularVelocity * o,
        m = -(this.m_ptpMass.col1.x * c + this.m_ptpMass.col2.x * h),
        p = -(this.m_ptpMass.col1.y * c + this.m_ptpMass.col2.y * h);
      if (
        ((this.m_ptpImpulse.x += m),
        (this.m_ptpImpulse.y += p),
        (i.m_linearVelocity.x -= i.m_invMass * m),
        (i.m_linearVelocity.y -= i.m_invMass * p),
        (i.m_angularVelocity -= i.m_invI * (o * p - a * m)),
        (n.m_linearVelocity.x += n.m_invMass * m),
        (n.m_linearVelocity.y += n.m_invMass * p),
        (n.m_angularVelocity += n.m_invI * (s * p - l * m)),
        this.m_enableMotor && this.m_limitState != b2Joint.e_equalLimits)
      ) {
        var u = n.m_angularVelocity - i.m_angularVelocity - this.m_motorSpeed,
          d = -this.m_motorMass * u,
          y = this.m_motorImpulse;
        (this.m_motorImpulse = b2Math.b2Clamp(
          this.m_motorImpulse + d,
          -t.dt * this.m_maxMotorTorque,
          t.dt * this.m_maxMotorTorque
        )),
          (d = this.m_motorImpulse - y),
          (i.m_angularVelocity -= i.m_invI * d),
          (n.m_angularVelocity += n.m_invI * d);
      }
      if (this.m_enableLimit && this.m_limitState != b2Joint.e_inactiveLimit) {
        var b = n.m_angularVelocity - i.m_angularVelocity,
          _ = -this.m_motorMass * b;
        this.m_limitState == b2Joint.e_equalLimits
          ? (this.m_limitImpulse += _)
          : this.m_limitState == b2Joint.e_atLowerLimit
          ? ((r = this.m_limitImpulse),
            (this.m_limitImpulse = b2Math.b2Max(this.m_limitImpulse + _, 0)),
            (_ = this.m_limitImpulse - r))
          : this.m_limitState == b2Joint.e_atUpperLimit &&
            ((r = this.m_limitImpulse),
            (this.m_limitImpulse = b2Math.b2Min(this.m_limitImpulse + _, 0)),
            (_ = this.m_limitImpulse - r)),
          (i.m_angularVelocity -= i.m_invI * _),
          (n.m_angularVelocity += n.m_invI * _);
      }
    },
    SolvePositionConstraints: function () {
      var t,
        e,
        i,
        n = this.m_body1,
        o = this.m_body2,
        a = 0;
      i = n.m_R;
      var r =
          i.col1.x * this.m_localAnchor1.x + i.col2.x * this.m_localAnchor1.y,
        s = i.col1.y * this.m_localAnchor1.x + i.col2.y * this.m_localAnchor1.y;
      i = o.m_R;
      var l =
          i.col1.x * this.m_localAnchor2.x + i.col2.x * this.m_localAnchor2.y,
        c = i.col1.y * this.m_localAnchor2.x + i.col2.y * this.m_localAnchor2.y,
        h = n.m_position.x + r,
        m = n.m_position.y + s,
        p = o.m_position.x + l,
        u = o.m_position.y + c,
        d = p - h,
        y = u - m;
      a = Math.sqrt(d * d + y * y);
      var b = n.m_invMass,
        _ = o.m_invMass,
        g = n.m_invI,
        f = o.m_invI;
      (this.K1.col1.x = b + _),
        (this.K1.col2.x = 0),
        (this.K1.col1.y = 0),
        (this.K1.col2.y = b + _),
        (this.K2.col1.x = g * s * s),
        (this.K2.col2.x = -g * r * s),
        (this.K2.col1.y = -g * r * s),
        (this.K2.col2.y = g * r * r),
        (this.K3.col1.x = f * c * c),
        (this.K3.col2.x = -f * l * c),
        (this.K3.col1.y = -f * l * c),
        (this.K3.col2.y = f * l * l),
        this.K.SetM(this.K1),
        this.K.AddM(this.K2),
        this.K.AddM(this.K3),
        this.K.Solve(b2RevoluteJoint.tImpulse, -d, -y);
      var v = b2RevoluteJoint.tImpulse.x,
        x = b2RevoluteJoint.tImpulse.y;
      (n.m_position.x -= n.m_invMass * v),
        (n.m_position.y -= n.m_invMass * x),
        (n.m_rotation -= n.m_invI * (r * x - s * v)),
        n.m_R.Set(n.m_rotation),
        (o.m_position.x += o.m_invMass * v),
        (o.m_position.y += o.m_invMass * x),
        (o.m_rotation += o.m_invI * (l * x - c * v)),
        o.m_R.Set(o.m_rotation);
      var S = 0;
      if (this.m_enableLimit && this.m_limitState != b2Joint.e_inactiveLimit) {
        var w = o.m_rotation - n.m_rotation - this.m_intialAngle,
          C = 0;
        this.m_limitState == b2Joint.e_equalLimits
          ? ((e = b2Math.b2Clamp(
              w,
              -b2Settings.b2_maxAngularCorrection,
              b2Settings.b2_maxAngularCorrection
            )),
            (C = -this.m_motorMass * e),
            (S = b2Math.b2Abs(e)))
          : this.m_limitState == b2Joint.e_atLowerLimit
          ? ((e = w - this.m_lowerAngle),
            (S = b2Math.b2Max(0, -e)),
            (e = b2Math.b2Clamp(
              e + b2Settings.b2_angularSlop,
              -b2Settings.b2_maxAngularCorrection,
              0
            )),
            (C = -this.m_motorMass * e),
            (t = this.m_limitPositionImpulse),
            (this.m_limitPositionImpulse = b2Math.b2Max(
              this.m_limitPositionImpulse + C,
              0
            )),
            (C = this.m_limitPositionImpulse - t))
          : this.m_limitState == b2Joint.e_atUpperLimit &&
            ((e = w - this.m_upperAngle),
            (S = b2Math.b2Max(0, e)),
            (e = b2Math.b2Clamp(
              e - b2Settings.b2_angularSlop,
              0,
              b2Settings.b2_maxAngularCorrection
            )),
            (C = -this.m_motorMass * e),
            (t = this.m_limitPositionImpulse),
            (this.m_limitPositionImpulse = b2Math.b2Min(
              this.m_limitPositionImpulse + C,
              0
            )),
            (C = this.m_limitPositionImpulse - t)),
          (n.m_rotation -= n.m_invI * C),
          n.m_R.Set(n.m_rotation),
          (o.m_rotation += o.m_invI * C),
          o.m_R.Set(o.m_rotation);
      }
      return a <= b2Settings.b2_linearSlop && S <= b2Settings.b2_angularSlop;
    },
    m_localAnchor1: new b2Vec2(),
    m_localAnchor2: new b2Vec2(),
    m_ptpImpulse: new b2Vec2(),
    m_motorImpulse: null,
    m_limitImpulse: null,
    m_limitPositionImpulse: null,
    m_ptpMass: new b2Mat22(),
    m_motorMass: null,
    m_intialAngle: null,
    m_lowerAngle: null,
    m_upperAngle: null,
    m_maxMotorTorque: null,
    m_motorSpeed: null,
    m_enableLimit: null,
    m_enableMotor: null,
    m_limitState: 0,
  }),
  (b2RevoluteJoint.tImpulse = new b2Vec2());
var b2RevoluteJointDef = Class.create();
Object.extend(b2RevoluteJointDef.prototype, b2JointDef.prototype),
  Object.extend(b2RevoluteJointDef.prototype, {
    initialize: function () {
      (this.type = b2Joint.e_unknownJoint),
        (this.userData = null),
        (this.body1 = null),
        (this.body2 = null),
        (this.collideConnected = !1),
        (this.type = b2Joint.e_revoluteJoint),
        (this.anchorPoint = new b2Vec2(0, 0)),
        (this.lowerAngle = 0),
        (this.upperAngle = 0),
        (this.motorTorque = 0),
        (this.motorSpeed = 0),
        (this.enableLimit = !1),
        (this.enableMotor = !1);
    },
    anchorPoint: null,
    lowerAngle: null,
    upperAngle: null,
    motorTorque: null,
    motorSpeed: null,
    enableLimit: null,
    enableMotor: null,
  }),
  (SimpleText.prototype.manageSprites = function (t) {
    var e,
      i,
      n = t.length,
      o = this.sprites.length;
    if (n > o)
      for (e = 0; n - o > e; e++)
        (i = new SimpleText.spriteClass(
          this.font,
          this.width,
          this.height,
          this.charMap.length
        )),
          this.sprites.push(i),
          this.parent.addChild(i);
    if (o > n) {
      for (e = 0; o - n > e; e++) this.parent.removeChild(this.sprites[e]);
      this.sprites.splice(0, o - n);
    }
  }),
  (SimpleText.prototype.getCharIx = function (t) {
    for (var e = 0; e < this.charMap.length; e++)
      if (this.charMap[e] == t) return e;
    return -1;
  }),
  (SimpleText.prototype.getCharWidth = function (t) {
    var e = this.getCharIx(t);
    return e >= 0 && this.charWidth[e] ? this.charWidth[e] : this.width;
  }),
  (SimpleText.prototype.getWidth = function () {
    for (var t = 0, e = 0; e < this.text.length; e++)
      t += this.getCharWidth(this.text.substr(e, 1)) + this.charSpacing;
    return t;
  }),
  (SimpleText.prototype.write = function (t) {
    var e, i, n, o, a;
    (t += ""),
      (this.text = t),
      this.manageSprites(t),
      (e = this.x),
      (i = this.y),
      this.align == SimpleText.ALIGN_CENTER &&
        (e =
          this.x -
          (this.getWidth() / 2) * this.scale +
          (this.getCharWidth(this.text.substr(0, 1)) / 2) * this.scale),
      this.align == SimpleText.ALIGN_RIGHT &&
        (e = this.x - this.getWidth() * this.scale),
      (n = new Vector(e - this.x, 0)),
      n.rotate(-this.rotation),
      (e = n.x + this.x),
      (i = n.y + this.y),
      (n = new Vector(0, 0));
    for (var r = 0; r < t.length; r++)
      if (
        ((this.sprites[r].visible = !0),
        (a = this.charMap.indexOf(t.substr(r, 1))),
        0 > a)
      )
        this.sprites[r].visible = !1;
      else {
        var s = this.getCharWidth(this.text.substr(r, 1));
        (this.sprites[r].scaleX = this.sprites[r].scaleY = this.scale),
          this.sprites[r].gotoAndStop(a),
          (o = n.clone()),
          (o.x *= this.scale),
          o.rotate(-this.rotation),
          (this.sprites[r].x =
            o.x + ("," == this.text.substr(r, 1) ? e - s / 2 : e)),
          (this.sprites[r].y = o.y + i),
          (this.sprites[r].rotation = this.rotation),
          (this.sprites[r]["static"] = this["static"]),
          (this.sprites[r].opacity = this.opacity),
          (this.sprites[r].ignoreViewport = this.ignoreViewport),
          (this.sprites[r].gx = this.sprites[r].x),
          (this.sprites[r].gy = this.sprites[r].y),
          (this.sprites[r].gscaleX = this.sprites[r].scaleX),
          (this.sprites[r].gscaleY = this.sprites[r].scaleY),
          (this.sprites[r].grotation = this.sprites[r].rotation),
          (this.sprites[r].gopacity = this.sprites[r].opacity),
          (n.x += s + this.charSpacing);
      }
  }),
  (SimpleText.prototype.refresh = function () {
    this.write(this.text);
  }),
  (SimpleText.prototype.addToGroup = function (t) {
    for (var e = 0; e < this.sprites.length; e++)
      (this.sprites[e].gx = this.sprites[e].x / 2),
        (this.sprites[e].gy = this.sprites[e].y),
        t.addChild(this.sprites[e], !1);
  }),
  (SimpleText.prototype.putToGroup = function (t) {
    for (var e = 0; e < this.sprites.length; e++)
      (this.sprites[e].gx = this.sprites[e].x),
        (this.sprites[e].gy = this.sprites[e].y),
        t.addChild(this.sprites[e], !1);
  }),
  (SimpleText.prototype.refreshOnTween = function (t) {
    t.target.obj.refresh();
  }),
  (SimpleText.prototype.setPosition = function (t, e) {
    (this.x = t), (this.y = e), this.refresh();
  }),
  (SimpleText.prototype.removeTweens = function () {
    this.stage && this.stage.clearObjectTweens(this);
  }),
  (SimpleText.prototype.addTween = function (t, e, i, n, o, a) {
    if (this.stage) {
      var r = this[t];
      if (!isNaN(r)) {
        var s = this.stage.createTween(this, t, r, e, i, n);
        return (s.onchange = a), (s.onfinish = o), s;
      }
    }
  }),
  (SimpleText.prototype.moveTo = function (t, e, i, n, o, a) {
    if (((i = ~~i), 0 >= i)) this.setPosition(t, e);
    else {
      var r = this.addTween("x", t, i, n, o, a);
      r &&
        (r.addEventListener("change", this.refreshOnTween),
        r.addEventListener("finish", this.refreshOnTween),
        r.play());
      var s = this.addTween("y", e, i, n, r ? null : o, r ? null : a);
      s &&
        (s.addEventListener("change", this.refreshOnTween),
        s.addEventListener("finish", this.refreshOnTween),
        s.play());
    }
    return this;
  }),
  (SimpleText.prototype.moveBy = function (t, e, i, n, o, a) {
    return this.moveTo(this.x + t, this.y + e, i, n, o, a);
  }),
  (SimpleText.prototype.fadeTo = function (t, e, i, n, o) {
    if (((e = ~~e), 0 >= e)) this.opacity = t;
    else {
      var a = this.addTween("opacity", t, e, i, n, o);
      a &&
        (a.play(),
        a.addEventListener("change", this.refreshOnTween),
        a.addEventListener("finish", this.refreshOnTween));
    }
    return this;
  }),
  (SimpleText.prototype.fadeBy = function (t, e, i, n, o) {
    var a = Math.max(0, Math.min(1, this.opacity + t));
    return this.fadeTo(a, e, i, n, o);
  }),
  (SimpleText.prototype.rotateTo = function (t, e, i, n, o) {
    if (((e = ~~e), 0 >= e)) this.rotation = t;
    else {
      var a = this.addTween("rotation", t, e, i, n, o);
      a &&
        (a.play(),
        a.addEventListener("change", this.refreshOnTween),
        a.addEventListener("finish", this.refreshOnTween));
    }
    return this;
  }),
  (SimpleText.prototype.rotateBy = function (t, e, i, n, o) {
    return this.rotateTo(this.rotation + t, e, i, n, o);
  }),
  (SimpleText.prototype.scaleTo = function (t, e, i, n, o) {
    if (((e = ~~e), 0 >= e)) this.scale = t;
    else {
      var a = this.addTween("scale", t, e, i, n, o);
      a &&
        (a.play(),
        a.addEventListener("change", this.refreshOnTween),
        a.addEventListener("finish", this.refreshOnTween));
    }
    return this;
  }),
  (SimpleText.spriteClass = Sprite),
  (SimpleText.ALIGN_LEFT = 0),
  (SimpleText.ALIGN_RIGHT = 1),
  (SimpleText.ALIGN_CENTER = 2),
  (AudioPlayer.prototype.createNewAudio = function () {
    if (AudioMixer.isWebAudioSupport()) {
      this.gainNode = AudioMixer.waContext.createGainNode
        ? AudioMixer.waContext.createGainNode()
        : AudioMixer.waContext.createGain();
      var t = AudioMixer.waContext.createBufferSource();
      return (
        t.connect(this.gainNode),
        this.gainNode.connect(AudioMixer.waContext.destination),
        t
      );
    }
    return document.createElement("audio");
  }),
  (AudioPlayer.prototype.isMp3Support = function () {
    return "" != document.createElement("audio").canPlayType("audio/mpeg");
  }),
  (AudioPlayer.prototype.init = function (t) {
    return (
      (this.basePath = t ? t : ""),
      (this.delayPlay = "ontouchstart" in window),
      (this.audioWrapper = this.createNewAudio()),
      (this.mp3Support = this.isMp3Support()),
      !0
    );
  }),
  (AudioPlayer.prototype.play = function (t, e) {
    if (this.disabled) return !1;
    var i = this.basePath + "/" + t + (this.mp3Support ? ".mp3" : ".ogg");
    if (
      (this.stop(),
      (this.audioWrapper = this.createNewAudio()),
      (this.audioWrapper.doLoop = e ? !0 : !1),
      (this.audioWrapper.fileName = t),
      AudioMixer.isWebAudioSupport())
    ) {
      var n = this;
      this.loadSound(i, function (t) {
        n.audioWrapper.buffer ||
          ((n.audioWrapper.buffer = t),
          n.audioWrapper.noteOn
            ? n.audioWrapper.noteOn(0)
            : n.audioWrapper.start(0),
          (n.startPlayTime = new Date().getTime()),
          (n.audioWrapper.loop = e),
          "undefined" != typeof n.audioWrapper.playbackState
            ? (n.waCheckInterval = setInterval(function () {
                return n.audioWrapper
                  ? void (
                      n.audioWrapper.playbackState ==
                        n.audioWrapper.FINISHED_STATE && n.controlPlay()
                    )
                  : void clearInterval(n.waCheckInterval);
              }, 100))
            : (n.audioWrapper.onended = n.controlPlay));
      });
    } else
      (this.audioWrapper.src = i),
        (this.audioWrapper.type = this.mp3Support ? "audio/mpeg" : "audio/ogg"),
        (this.audioWrapper.loop = !1),
        (this.audioWrapper.preload = "auto"),
        this.audioWrapper.load(),
        this.delayPlay
          ? (this.audioWrapper.addEventListener("canplay", this.readyToPlay),
            this.audioWrapper.addEventListener(
              "canplaythrough",
              this.readyToPlay
            ))
          : this.audioWrapper.play(),
        this.audioWrapper.addEventListener("ended", this.controlPlay, !1);
    (this.busy = !0), (this.startPlayTime = new Date().getTime());
  }),
  (AudioPlayer.prototype.loadSound = function (t, e) {
    if (AudioMixer.buffer[t]) return void (e && e(AudioMixer.buffer[t]));
    var i = null;
    (i = window.XMLHttpRequest
      ? new XMLHttpRequest()
      : new ActiveXObject("Microsoft.XMLHTTP")),
      i.open("GET", t, !0),
      (i.responseType = "arraybuffer"),
      (i.onreadystatechange = function () {
        4 != this.readyState ||
          (200 != this.status && 0 != this.status) ||
          AudioMixer.waContext.decodeAudioData(this.response, function (i) {
            (AudioMixer.buffer[t] = i), e && e(i);
          });
      }),
      i.send();
  }),
  (AudioPlayer.prototype.readyToPlay = function (t) {
    t.currentTarget.alreadyLoaded ||
      ((t.currentTarget.alreadyLoaded = !0), t.currentTarget.play());
  }),
  (AudioPlayer.prototype.stop = function () {
    if (this.busy && ((this.busy = !1), this.audioWrapper)) {
      try {
        AudioMixer.isWebAudioSupport()
          ? this.audioWrapper.noteOff
            ? this.audioWrapper.noteOff(0)
            : this.audioWrapper.stop(0)
          : ((this.audioWrapper.currentTime = 0),
            this.audioWrapper.pause(),
            this.audioWrapper.removeEventListener("canplay", this.readyToPlay),
            this.audioWrapper.removeEventListener(
              "canplaythrough",
              this.readyToPlay
            ));
      } catch (t) {}
      this.audioWrapper = null;
    }
  }),
  (AudioPlayer.prototype.pause = function () {
    AudioMixer.isWebAudioSupport()
      ? this.audioWrapper && this.audioWrapper.disconnect()
      : this.audioWrapper && this.audioWrapper.pause();
  }),
  (AudioPlayer.prototype.resume = function () {
    if (AudioMixer.isWebAudioSupport()) {
      if (this.audioWrapper)
        try {
          this.audioWrapper.connect(this.gainNode);
        } catch (t) {}
    } else this.audioWrapper && this.audioWrapper.play();
  }),
  (AudioPlayer.prototype.controlPlay = function () {
    this.audioWrapper &&
      (this.audioWrapper.doLoop
        ? AudioMixer.isWebAudioSupport() ||
          (Utils.isFirefox()
            ? this.play(this.audioWrapper.fileName, !0)
            : ((this.audioWrapper.currentTime = 0), this.audioWrapper.play()))
        : ((this.busy = !1),
          "function" == typeof this.onend && this.onend(),
          this.waCheckInterval && clearInterval(this.waCheckInterval)));
  }),
  (AudioPlayer.prototype.getPosition = function () {
    if (AudioMixer.isWebAudioSupport()) {
      if (!this.startPlayTime) return 0;
      var t = this.getDuration();
      if (!t) return 0;
      var e = (new Date().getTime() - this.startPlayTime) / 1e3;
      return t >= e
        ? e
        : this.audioWrapper.doLoop
        ? e - Math.floor(e / t) * t
        : t;
    }
    return this.audioWrapper.currentTime ? this.audioWrapper.currentTime : 0;
  }),
  (AudioPlayer.prototype.getDuration = function () {
    return AudioMixer.isWebAudioSupport()
      ? this.audioWrapper.buffer
        ? this.audioWrapper.buffer.duration
        : 0
      : this.audioWrapper.duration
      ? this.audioWrapper.duration
      : 0;
  }),
  (AudioPlayer.prototype.setVolume = function (t) {
    (this.volume = t),
      this.volume < 0 && (this.volume = 0),
      this.volume > 1 && (this.volume = 1),
      AudioMixer.isWebAudioSupport()
        ? (this.gainNode.gain.value = this.volume)
        : (this.audioWrapper.volume = this.volume);
  }),
  (AudioPlayer.prototype.getVolume = function () {
    return this.volume;
  }),
  (AudioMixer.prototype.init = function (t, e) {
    if (AudioMixer.isWebAudioSupport()) {
      AudioMixer.waContext = new window.AudioContext();
      var i = AudioMixer.waContext.createBuffer(1, 1, 22050),
        n = AudioMixer.waContext.createBufferSource();
      (n.buffer = i),
        n.connect(AudioMixer.waContext.destination),
        n.noteOn ? n.noteOn(0) : n.start(0);
    }
    AudioMixer.isWebAudioSupport() ||
      -1 == navigator.userAgent.toLowerCase().indexOf("mac") ||
      ((this.singleChannelMode = !0), (e = 1)),
      (this.path = t),
      (this.channels = []);
    for (var o = 0; e > o; o++)
      (this.channels[o] = new AudioPlayer()), this.channels[o].init(t);
    Utils.addEventListener("hidewindow", Utils.proxy(this.pauseOnHide, this)),
      Utils.addEventListener(
        "showwindow",
        Utils.proxy(this.resumeOnShow, this)
      );
  }),
  (AudioMixer.prototype.pauseOnHide = function () {
    if (AudioMixer.AUTO_PAUSE_ON_TAB_HIDE)
      for (var t = 0; t < this.channels.length; t++) this.channels[t].pause();
  }),
  (AudioMixer.prototype.resumeOnShow = function () {
    if (AudioMixer.AUTO_PAUSE_ON_TAB_HIDE)
      for (var t = 0; t < this.channels.length; t++) this.channels[t].resume();
  }),
  (AudioMixer.prototype.play = function (t, e, i, n) {
    var o = -1;
    return (
      (o = "number" == typeof n ? n : this.getFreeChannel(i)),
      o >= 0 &&
        o < this.channels.length &&
        (this.channels[o].stop(), this.channels[o].play(t, e)),
      this.channels[o]
    );
  }),
  (AudioMixer.prototype.stop = function (t) {
    t >= 0 && t < this.channels.length && this.channels[t].stop();
  }),
  (AudioMixer.prototype.getFreeChannel = function (t) {
    for (
      var e = -1, i = [], n = -1, o = -1, a = 0, r = 0;
      r < this.channels.length;
      r++
    )
      this.channels[r].locked ||
        (this.channels[r].busy
          ? ((a = new Date().getTime()),
            (a -= this.channels[r].startPlayTime),
            a > o && ((o = a), (n = r)))
          : i.push(r));
    return 0 == i.length ? !t && n >= 0 && (e = n) : (e = i[0]), e;
  }),
  (AudioMixer.isWebAudioSupport = function () {
    return Boolean(window.AudioContext);
  }),
  (window.AudioContext = window.AudioContext || window.webkitAudioContext),
  (AudioMixer.buffer = {}),
  (AudioMixer.waContext = null),
  (AudioMixer.AUTO_PAUSE_ON_TAB_HIDE = !0),
  (Animation.prototype.play = function () {
    this.playNext();
  }),
  (Animation.prototype.playNext = function () {
    if (this.currentAnimation >= 0) {
      var t = this.sequence[this.currentAnimation];
      t.onfinish && t.onfinish({ target: this }),
        "undefined" != typeof t.loop &&
          t.loop >= 0 &&
          (this.currentAnimation = t.loop - 1);
    }
    if (
      (this.currentAnimation++, this.currentAnimation >= this.sequence.length)
    )
      return (
        (this.ended = !0),
        void (
          "function" == typeof this.onfinish && this.onfinish({ target: this })
        )
      );
    var e,
      i,
      n,
      o,
      a,
      r,
      s,
      l,
      c = this.sequence[this.currentAnimation];
    (n = c.tweens),
      Utils.isArray(n) || (n = [n]),
      (e = c.duration || 0),
      (this.currentTweens = []);
    for (var h, m, p, u = null, d = 0; d < n.length; d++) {
      for (o = n[d], h = this.obj, m = o.prop, p = m.split("."); p.length > 1; )
        h = h[p.shift()];
      (m = p[0]),
        (i = o.duration),
        "undefined" == typeof i && (i = e),
        (a = o.from),
        "undefined" == typeof a && (a = h[m]),
        (r = o.to),
        "undefined" == typeof r && (r = h[m]),
        (l = o.ease || c.ease || null),
        (s = Animation.stage.createTween(h, m, a, r, i, l)),
        "undefined" != typeof o.onchange && (s.onchange = o.onchange),
        "undefined" != typeof o.onfinish && (s.onfinish = o.onfinish),
        s.play(),
        this.currentTweens.push(s),
        i == e && (u = s);
    }
    if (u) {
      var y = this,
        b = u.onfinish;
      u.onfinish = function (t) {
        "function" == typeof b && b(t), y.playNext();
      };
    } else this.endTimer = Animation.stage.setTimeout(this.playNext, e);
  }),
  (Animation.prototype.executeTweensMethod = function (t) {
    for (var e = 0; e < this.currentTweens.length; e++)
      this.currentTweens[e][t]();
  }),
  (Animation.prototype.clearTweens = function () {
    for (var t = 0; t < this.currentTweens.length; t++)
      this.currentTweens[t].destroy = !0;
    this.currentTweens = [];
  }),
  (Animation.prototype.stop = function () {
    this.ended ||
      (this.executeTweensMethod("stop"),
      this.startTimer && Animation.stage.clearTimeout(this.startTimer),
      this.endTimer && Animation.stage.clearTimeout(this.endTimer));
  }),
  (Animation.prototype.pause = function () {
    this.ended ||
      (this.executeTweensMethod("pause"),
      this.startTimer && this.startTimer.pause(),
      this.endTimer && this.endTimer.pause());
  }),
  (Animation.prototype.resume = function () {
    this.ended ||
      (this.executeTweensMethod("play"),
      this.startTimer && this.startTimer.resume(),
      this.endTimer && this.endTimer.resume());
  }),
  (Animation.stage = null),
  (Animation.play = function (t, e, i, n) {
    if (t && e) {
      t.stage && (Animation.stage = t.stage),
        Animation.stage || (Animation.stage = window.stage);
      var o = new Animation(t, e, i);
      return (
        n ? (o.startTimer = Animation.stage.setTimeout(o.play, n)) : o.play(), o
      );
    }
  }),
  (SpritesGroup.prototype.addChild = function (t, e) {
    "undefined" == typeof t.gscaleX && (t.gscaleX = 1),
      "undefined" == typeof t.gscaleY && (t.gscaleY = 1),
      "undefined" == typeof t.grotation && (t.grotation = 0),
      "undefined" == typeof t.gopacity && (t.gopacity = 1),
      this.sprites.push(t),
      e && this.stage.addChild(t),
      this.update();
  }),
  (SpritesGroup.prototype.removeChild = function (t, e) {
    (this.sprites = Utils.removeFromArray(this.sprites, t)),
      e && (t.destroy = !0);
  }),
  (SpritesGroup.prototype.remove = function () {
    for (var t = 0; t < this.sprites.length; t++) this.sprites[t].destroy = !0;
    this.sprites = [];
  }),
  (SpritesGroup.prototype.update = function () {
    for (var t, e = 0; e < this.sprites.length; e++) {
      t = this.sprites[e];
      var i = t.gx,
        n = t.gy,
        o = new Vector(i, n);
      o.rotate(-this.rotation),
        (i += o.x),
        (n += o.y),
        (i *= this.scaleX),
        (n *= this.scaleY),
        (i += this.x),
        (n += this.y),
        (t.x = i),
        (t.y = n),
        (t.scaleX = t.gscaleX * this.scaleX),
        (t.scaleY = t.gscaleY * this.scaleY),
        (t.rotation = t.grotation + this.rotation),
        (t.opacity = t.gopacity * this.opacity);
    }
  }),
  Utils.extend(TilesSprite, Sprite),
  (TilesSprite.prototype.currentFrameX = 0),
  (TilesSprite.create = function (t, e) {
    if ("string" == typeof t) {
      if (((e = e || window.library), !e))
        throw new Error(
          "Could not create sprite from asset '%s'. Library not found.",
          t
        );
      t = e.getAsset(t);
    }
    return new TilesSprite(
      t.bitmap,
      t.width || 1,
      t.height || 1,
      t.framesCount || (t.frames || 1) * (t.layers || 1),
      t.frames || 1,
      t.layers || 1
    );
  }),
  (TilesSprite.prototype.gotoAndStop = function (t) {
    (this.currentFrameX = t), this.stop();
  }),
  (TilesSprite.prototype.gotoAndPlay = function (t, e) {
    (this.currentFrameX = t), this.play(e);
  }),
  (TilesSprite.prototype.dispatchEvent = function (t, e) {
    if ("animend" == t) {
      if (!e.fromTileSprite) return;
      delete e.fromTileSprite;
    }
    return EventsManager.dispatchEvent(this, t, e);
  }),
  (TilesSprite.changeStep = function (t) {
    var e = t.target;
    e.animated &&
      ((e.currentFrameX += e.animDirection),
      e.animDirection > 0 &&
        e.currentFrameX >= e.framesCount &&
        ((e.currentFrameX = 0),
        e.hasEventListener("animend") &&
          e.dispatchEvent("animend", {
            target: e,
            delta: t.delta,
            fromTileSprite: !0,
          })),
      e.animDirection < 0 &&
        e.currentFrameX < 0 &&
        ((e.currentFrameX = e.framesCount - 1),
        e.hasEventListener("animend") &&
          e.dispatchEvent("animend", {
            target: e,
            delta: t.delta,
            fromTileSprite: !0,
          })));
  }),
  (TilesSprite.sync = function (t) {
    var e = t.target;
    (e.currentLayer = Math.floor(e.currentFrameX / e.totalFrames)),
      (e.currentFrame = e.currentFrameX - e.currentLayer * e.totalFrames);
  });
var levels = [
    {
      objects: [
        { type: "tube1", x: 20, y: 197, rotation: 0 },
        { type: "tube2", x: 460, y: 197, rotation: 0 },
        { type: "invisible_wall_big", x: 62, y: 231, rotation: 0 },
        { type: "invisible_wall_big", x: 212, y: 231, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 215,
          y: 185,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_small", x: 238, y: 112, rotation: 0 },
        { type: "invisible_wall_small", x: 266, y: 112, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 288,
          y: 137,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_big", x: 363, y: 231, rotation: 0 },
        { type: "invisible_wall_small", x: 462, y: 231, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 169,
          y: 35,
          rotation: -0.39999999999999997,
          restitution: 0.4,
        },
        { type: "button_red", x: 173, y: 263, rotation: 0 },
        { type: "trap", x: 270, y: 208, rotation: 0 },
        { type: "earth_lvl1", x: 165, y: 225, rotation: 0 },
        { type: "fan", x: 173, y: 152, rotation: 0 },
        { type: "lever", x: 250, y: 167, rotation: 0 },
        { type: "tip1", x: 85, y: 112, rotation: 0 },
        { type: "tip2", x: 360, y: 50, rotation: 0 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube1", x: 29, y: 128, rotation: 0 },
        { type: "tube2", x: 460, y: 80, rotation: 0 },
        { type: "invisible_wall_big", x: 68, y: 161, rotation: 0 },
        { type: "invisible_wall_big", x: 500, y: 115, rotation: 0 },
        { type: "invisible_wall_big", x: 145, y: 161, rotation: 0 },
        { type: "invisible_wall_small", x: 313, y: 161, rotation: 0 },
        { type: "invisible_wall_small", x: 329, y: 161, rotation: 0 },
        { type: "invisible_wall_small", x: 208, y: 178, rotation: 0 },
        { type: "invisible_wall_small", x: 306, y: 178, rotation: 0 },
        { type: "invisible_wall_big", x: 404, y: 37, rotation: 0 },
        { type: "invisible_wall_big", x: 305, y: 37, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 239,
          y: 14,
          rotation: 1.5500000000000007,
        },
        { type: "invisible_wall_big", x: 426, y: 190, rotation: 1.5708 },
        { type: "button_red", x: 449, y: 148, rotation: 0 },
        { type: "Lift", x: 391, y: 205, rotation: 0 },
        { type: "btn2", x: 257, y: 35, rotation: 0 },
        { type: "bridge_lvl2", x: 256, y: 68, rotation: 0 },
        { type: "ButtonSystem", x: 258, y: 55, rotation: 0 },
        { type: "bollMc", x: 472, y: 13, rotation: 0 },
        { type: "Fire", x: 259, y: 249, rotation: 0 },
        { type: "Neutral1", x: 216, y: 221, rotation: 0 },
        { type: "Neutral2", x: 293, y: 233, rotation: 0 },
        { type: "Lvl2_Hint1", x: 135, y: 55, rotation: 0 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube1", x: 153, y: 15, rotation: 1.5707963267948966 },
        { type: "tube2", x: 461, y: 123, rotation: 0 },
        { type: "invisible_wall_big", x: 83, y: 156, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 60,
          y: 142,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_big", x: 301, y: 156, rotation: 0 },
        { type: "invisible_wall_big", x: 431, y: 156, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 156,
          y: 230,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_big",
          x: 228,
          y: 231,
          rotation: 1.5707963267948966,
        },
        { type: "fence", x: 370, y: 123, rotation: 0 },
        { type: "btn", x: 80, y: 152, rotation: 0 },
        {
          type: "bridge_lvl3",
          x: 176,
          y: 161,
          rotation: 0,
          density: 0,
          custom: "bridge1",
        },
        {
          type: "bridge_lvl3",
          x: 209,
          y: 161,
          rotation: 0,
          density: 0,
          custom: "bridge2",
        },
        { type: "earth1_lvl3", x: 141, y: 160, rotation: 0 },
        { type: "earth2_lvl3", x: 242, y: 160, rotation: 0 },
        { type: "btn_lvl3_red", x: 121.5, y: 183.5, rotation: 0 },
        { type: "btn_lvl3_red", x: 140.5, y: 208.5, rotation: 0 },
        { type: "btn_lvl3_green", x: 121.5, y: 232.5, rotation: 0 },
        { type: "btn_lvl3_red", x: 137.5, y: 259.5, rotation: 0 },
        { type: "btn_lvl3_red", x: 262, y: 183, rotation: 0 },
        { type: "btn_lvl3_red", x: 243, y: 208.5, rotation: 0 },
        { type: "btn_lvl3_red", x: 262, y: 232, rotation: 0 },
        { type: "btn_lvl3_red", x: 246, y: 259, rotation: 0 },
        { type: "numbers_lvl3", x: 193, y: 221, rotation: 0 },
        { type: "doors_lvl3", x: 193, y: 222, rotation: 0 },
        { type: "exit", x: 393, y: 136, rotation: 0 },
        { type: "terminator_appear", x: 340, y: 141, rotation: 0 },
        { type: "lava_lvl3", x: 191.5, y: 274, rotation: 0 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube1", x: 19, y: 202, rotation: 0 },
        { type: "tube2", x: 468, y: 204, rotation: 0 },
        { type: "invisible_wall_big", x: 440, y: 237, rotation: 0 },
        { type: "invisible_wall_big", x: 33, y: 237, rotation: 0 },
        { type: "invisible_wall_big", x: 29, y: 114, rotation: 0 },
        { type: "invisible_wall_big", x: 178, y: 114, rotation: 0 },
        { type: "lever", x: 130, y: 75, rotation: 0, custom: "no_cover" },
        { type: "invisible_wall_big", x: 453, y: 62, rotation: 0 },
        { type: "invisible_wall_big", x: 454, y: 113, rotation: 0 },
        { type: "invisible_wall_big", x: 455, y: 165, rotation: 0 },
        { type: "btn", x: 433, y: 58, rotation: 0 },
        { type: "btn", x: 433, y: 110, rotation: 0 },
        { type: "btn", x: 433, y: 162, rotation: 0 },
        { type: "earth_move", x: 134, y: 346, rotation: 0, custom: "earth1" },
        { type: "earth_fixed", x: 186, y: 278, rotation: 0 },
        { type: "earth_move", x: 237, y: 277, rotation: 0, custom: "earth2" },
        { type: "earth_fixed", x: 289, y: 278, rotation: 0 },
        { type: "earth_move", x: 339, y: 346, rotation: 0, custom: "earth3" },
        { type: "bridge_lvl4", x: 313, y: 117, rotation: 0 },
        { type: "hose", x: 210, y: 30, rotation: 0 },
        { type: "antiant_anim", x: 217, y: 79, rotation: 0 },
        { type: "log_lvl4", x: 128, y: 139, rotation: 0, custom: 3 },
        { type: "btn3", x: 163, y: 133, rotation: 0, custom: 1 },
        { type: "btn3", x: 194, y: 133, rotation: 0, custom: 2 },
        { type: "btn3", x: 225, y: 133, rotation: 0, custom: 3 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube1", x: 23, y: 67, rotation: 0 },
        { type: "tube2", x: 456, y: 222, rotation: 0 },
        { type: "invisible_wall_big", x: 55, y: 101, rotation: 0 },
        { type: "invisible_wall_big", x: 100, y: 194, rotation: 0 },
        { type: "invisible_wall_big", x: 250, y: 194, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 442,
          y: 194,
          rotation: 0,
          custom: "cancelSpeed",
        },
        { type: "invisible_wall_big", x: 447, y: 257, rotation: 0 },
        { type: "invisible_wall_big", x: 64, y: 190, rotation: 0.35 },
        { type: "fireball", x: 50, y: 150, rotation: 0 },
        { type: "moving_fence", x: 83, y: 188, rotation: 0 },
        { type: "earth2_lvl5", x: 78, y: 202, rotation: 0 },
        { type: "btn2", x: 184, y: 190, rotation: 0 },
        { type: "bridge_lvl5", x: 292, y: 262, rotation: 0, density: 0 },
        { type: "earth1_lvl5", x: 284.5, y: 261, rotation: 0, density: 0 },
        {
          type: "lever",
          x: 286,
          y: 235,
          rotation: Math.PI,
          custom: "no_static",
        },
        { type: "Lvl5_Hint1", x: 240, y: 55, rotation: 0 },
        { type: "arrow_hint5", x: 125, y: 40, rotation: 0.25 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube1", x: 15, y: 197, rotation: 0, custom: !0 },
        { type: "tube2", x: 474, y: 198, rotation: 0 },
        { type: "invisible_wall_big", x: 60, y: 231.5, rotation: 0 },
        { type: "invisible_wall_big", x: 135, y: 231.5, rotation: 0 },
        { type: "invisible_wall_big", x: 132, y: 135.5, rotation: 0 },
        { type: "invisible_wall_small", x: 182, y: 140.5, rotation: 0 },
        { type: "invisible_wall_small", x: 182, y: 145.5, rotation: 0 },
        { type: "invisible_wall_small", x: 182, y: 150.5, rotation: 0 },
        { type: "invisible_wall_small", x: 303, y: 230, rotation: 0 },
        { type: "invisible_wall_small", x: 323, y: 230, rotation: 0 },
        { type: "invisible_wall_big", x: 470, y: 231, rotation: 0 },
        { type: "invisible_wall_big", x: 397, y: 305, rotation: Math.PI / 2 },
        { type: "lift_lvl6", x: 243, y: 329, rotation: 0 },
        { type: "spring_lvl6", x: 27, y: 98, rotation: Math.PI / 2 },
        { type: "btn2", x: 88, y: 135, rotation: 0 },
        { type: "lever", x: 182, y: 270, rotation: Math.PI / 2 },
        { type: "bridge_lvl6", x: 371, y: 235, rotation: 0 },
        { type: "earth_lvl6", x: 313, y: 238, rotation: 0 },
        { type: "button_red", x: 109, y: 71.5, rotation: 0 },
        {
          type: "indicator_lvl6",
          x: 90,
          y: 149,
          rotation: 0,
          custom: "indicator_left",
        },
        {
          type: "indicator_lvl6",
          x: 333,
          y: 237,
          rotation: 0,
          custom: "indicator_right",
        },
        { type: "caterpillar", x: 340, y: 202, rotation: 0 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube2", x: 460, y: 214, rotation: 0 },
        { type: "tube1", x: 21, y: 143, rotation: 0 },
        { type: "invisible_wall_small", x: 39, y: 177, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 61,
          y: 204,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_big", x: 139, y: 221, rotation: 0 },
        { type: "invisible_wall_small", x: 238, y: 221, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 260,
          y: 294,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_big",
          x: 347,
          y: 321,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_big", x: 420, y: 248, rotation: 0 },
        { type: "lever", x: 387, y: 145, rotation: 1.5707963267948966 },
        { type: "button_red", x: 137, y: 40, rotation: 0 },
        { type: "magnet", x: 86, y: 76, rotation: 0 },
        { type: "stripes", x: 86, y: 90, rotation: -0.5 },
        { type: "stripes", x: 96, y: 86, rotation: -0.5 },
        { type: "wire_lvl7", x: 91, y: 34, rotation: 0 },
        { type: "bridge_lvl7", x: 354, y: 217, rotation: 0 },
        { type: "earth_lvl7", x: 354, y: 277, rotation: 0 },
        { type: "ball_holder", x: 225, y: 27, rotation: 0 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube1", x: 257, y: 10, rotation: 1.5707963267948966 },
        { type: "tube2", x: 466, y: 234, rotation: 0 },
        { type: "invisible_wall_big", x: 267, y: 95, rotation: 0 },
        { type: "invisible_wall_big", x: 438, y: 95, rotation: 0 },
        { type: "invisible_wall_big", x: 86, y: 206, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 39,
          y: 132,
          rotation: 1.5009831567151233,
        },
        { type: "invisible_wall_big", x: 260, y: 264, rotation: 0 },
        { type: "invisible_wall_big", x: 410, y: 264, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 205,
          y: 116,
          rotation: 1.0500000000000003,
        },
        { type: "skeleton", x: 325, y: 155, rotation: 0 },
        { type: "box_lvl8", x: 320, y: 150, rotation: 0 },
        { type: "spring_lvl8", x: 171, y: 225, rotation: 1.5707963267948966 },
        { type: "slider", x: 325, y: 34, rotation: 0 },
        { type: "Baraban", x: 325, y: 103, rotation: 0 },
        { type: "electricity_10", x: 400, y: 93, rotation: 0 },
        {
          type: "button_blue_down",
          x: 66,
          y: 86,
          rotation: 1.5707963267948966,
          custom: "button_left",
        },
        {
          type: "button_blue_down",
          x: 108,
          y: 85,
          rotation: -1.5707963267948966,
          custom: "button_right",
        },
        { type: "button_blue_mid", x: 87, y: 86, rotation: 0 },
        { type: "button_red", x: 130, y: 235, rotation: 0 },
        { type: "bridge2_lvl8", x: 118, y: 159, rotation: Math.PI / 6 },
        { type: "link_lvl8", x: 118, y: 159, rotation: 0 },
        { type: "bridge_lvl8", x: 204, y: 159, rotation: 0 },
        { type: "earth_lvl8", x: 210, y: 108, rotation: 0 },
        { type: "link_lvl8", x: 204, y: 122, rotation: 0 },
        { type: "btn2", x: 46, y: 171, rotation: 1.5707963267948966 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube1", x: 27, y: 120, rotation: 0 },
        { type: "tube2", x: 460, y: 169, rotation: 0 },
        { type: "trampoline", x: 143, y: 256, rotation: 0 },
        { type: "invisible_wall_big", x: 37, y: 155, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 111,
          y: 230,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_big", x: 446, y: 204, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 372,
          y: 278,
          rotation: 1.5707963267948966,
        },
        { type: "lever", x: 282, y: 36, rotation: 0 },
        { type: "bbq", x: 214, y: 70, rotation: 0 },
        { type: "fly_lvl9", x: 248, y: 78, rotation: 0 },
        { type: "fly_lvl9", x: 181, y: 78, rotation: 0 },
        { type: "fire_lvl9", x: 215, y: 107, rotation: 0 },
        {
          type: "button_blue_down",
          x: 38,
          y: 233,
          rotation: 1.5707963267948966,
          custom: "button_left",
        },
        {
          type: "button_blue_down",
          x: 79,
          y: 232,
          rotation: -1.5707963267948966,
          custom: "button_right",
        },
        { type: "button_blue_mid", x: 58, y: 233, rotation: 0 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube1", x: 15, y: 105, rotation: 0 },
        { type: "tube2", x: 467, y: 78, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 60,
          y: 215,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_small", x: 37, y: 141, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 136,
          y: 120,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_small",
          x: 110,
          y: 45,
          rotation: 0.05000000000000002,
        },
        {
          type: "invisible_wall_small",
          x: 69,
          y: 60,
          rotation: -0.7500000000000001,
        },
        { type: "invisible_wall_small", x: 161, y: 249, rotation: 0 },
        { type: "invisible_wall_small", x: 179, y: 249, rotation: 0 },
        { type: "invisible_wall_small", x: 163, y: 193, rotation: 0 },
        { type: "invisible_wall_small", x: 184, y: 193, rotation: 0 },
        { type: "invisible_wall_small", x: 184, y: 185, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 215,
          y: 100,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_big",
          x: 282,
          y: 13,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_big", x: 207, y: 23, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 360,
          y: 47,
          rotation: -0.5499999999999999,
        },
        { type: "invisible_wall_small", x: 303, y: 84, rotation: -0.05 },
        {
          type: "invisible_wall_big",
          x: 283,
          y: 238,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_big",
          x: 315,
          y: 238,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_small",
          x: 288,
          y: 188,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_small",
          x: 293,
          y: 188,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_small",
          x: 298,
          y: 188,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_small",
          x: 303,
          y: 188,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_small",
          x: 308,
          y: 188,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_big", x: 137, y: 250, rotation: 0 },
        { type: "invisible_wall_big", x: 286, y: 250, rotation: 0 },
        { type: "invisible_wall_small", x: 386, y: 250, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 393,
          y: 185,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_big", x: 465, y: 113, rotation: 0 },
        { type: "fan_lvl10", x: 190, y: 10, rotation: 0 },
        { type: "earth_lvl10", x: 188, y: 15, rotation: 0 },
        { type: "fan", x: 98, y: 172, rotation: 0, custom: "fan1" },
        { type: "fan", x: 245, y: 172, rotation: 0, custom: "fan2" },
        { type: "fan", x: 355, y: 172, rotation: 0, custom: "fan3" },
        {
          type: "fan",
          x: 289,
          y: 58,
          rotation: 1.5707963267948966,
          custom: "fan4",
        },
        {
          type: "button_blue_down",
          x: 149,
          y: 110,
          rotation: 3.141592653589793,
          custom: "button_up_no_hint",
        },
        {
          type: "button_blue_down",
          x: 149,
          y: 136,
          rotation: 0,
          custom: "button_down_no_hint",
        },
        {
          type: "button_red",
          x: 30,
          y: 250,
          rotation: 0,
          custom: "button_fan1",
        },
        {
          type: "button_red",
          x: 172,
          y: 272,
          rotation: 0,
          custom: "button_fan2",
        },
        {
          type: "button_red",
          x: 356,
          y: 284,
          rotation: 0,
          custom: "button_fan3",
        },
        {
          type: "button_red",
          x: 148,
          y: 167,
          rotation: 0,
          custom: "button_fan4",
        },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "danger", x: 278, y: 36, rotation: 0 },
        { type: "btn2", x: 246, y: 273, rotation: 0 },
        { type: "wall1", x: 14, y: 234, rotation: 0 },
        { type: "wall2", x: 479, y: 233, rotation: 0 },
        { type: "tube1", x: 31, y: 112, rotation: 0, custom: !0 },
        { type: "tube2", x: 450, y: 112, rotation: 0 },
        { type: "invisible_wall_big", x: 53, y: 147, rotation: 0 },
        { type: "invisible_wall_big", x: 151, y: 258, rotation: 0 },
        { type: "invisible_wall_small", x: 249, y: 274, rotation: 0 },
        { type: "invisible_wall_small", x: 224, y: 281, rotation: Math.PI / 2 },
        { type: "invisible_wall_small", x: 270, y: 281, rotation: Math.PI / 2 },
        { type: "invisible_wall_big", x: 343, y: 258, rotation: 0 },
        { type: "invisible_wall_big", x: 442, y: 147, rotation: 0 },
        { type: "dart", x: 145, y: 41, rotation: 0 },
        { type: "ant_lvl11", x: 101, y: 40, rotation: 0 },
        { type: "cannon", x: 134, y: 56, rotation: 0 },
        { type: "button_red", x: 123, y: 70, rotation: 0, custom: "dont_hint" },
        { type: "flap", x: 123, y: 70, rotation: 0 },
        {
          type: "button_blue_down",
          x: 332,
          y: 73,
          rotation: 0,
          custom: "button_down",
        },
        {
          type: "button_blue_down",
          x: 331,
          y: 32,
          rotation: 3.141592653589793,
          custom: "button_up",
        },
        {
          type: "button_blue_mid",
          x: 332,
          y: 52,
          rotation: 1.5707963267948966,
        },
        { type: "earth_lvl11", x: 240, y: 232, rotation: 0 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube1", x: 21, y: 114, rotation: 0 },
        { type: "tube2", x: 449, y: 113, rotation: 0 },
        { type: "invisible_wall_big", x: 45, y: 147, rotation: 0 },
        { type: "invisible_wall_big", x: 133, y: 269, rotation: 0 },
        { type: "invisible_wall_small", x: 191, y: 282, rotation: 0 },
        { type: "invisible_wall_small", x: 288, y: 282, rotation: 0 },
        { type: "invisible_wall_big", x: 345, y: 273, rotation: 0 },
        { type: "invisible_wall_big", x: 401, y: 145, rotation: 0 },
        { type: "invisible_wall_small", x: 452, y: 94, rotation: 0 },
        { type: "invisible_wall_big", x: 188, y: 53, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 267,
          y: 25,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_big", x: 344, y: 24, rotation: 0 },
        { type: "invisible_wall_small", x: 444, y: 24, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 451,
          y: 48,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_small", x: 300, y: 200, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 328,
          y: 173,
          rotation: 1.5707963267948966,
        },
        { type: "trap", x: 90, y: 249, rotation: 0 },
        { type: "electricity_10", x: 290, y: 269, rotation: 0 },
        {
          type: "button_blue_left",
          x: 185,
          y: 38,
          rotation: 0,
          custom: "button_left",
        },
        { type: "button_blue_down", x: 215, y: 38, rotation: 0 },
        {
          type: "button_blue_left",
          x: 243,
          y: 38,
          rotation: 0,
          custom: "button_right",
        },
        { type: "lever", x: 81, y: 191, rotation: 0 },
        { type: "pump_up", x: 376, y: 215, rotation: 0 },
        { type: "pump_down", x: 377, y: 253, rotation: 0 },
        { type: "box_lvl12", x: 417, y: 55, rotation: 0 },
        { type: "crane", x: 417, y: 35, rotation: 0 },
        { type: "ball1", x: 240, y: 224, rotation: 0 },
        { type: "basket_invisible", x: 240, y: 273, rotation: 0 },
      ],
      joints: [
        { type: 0, point1: { x: 212, y: 266 } },
        { type: 0, point1: { x: 266, y: 266 } },
      ],
    },
    {
      objects: [
        { type: "tube1", x: 14, y: 189, rotation: 0 },
        { type: "tube2", x: 470, y: 186, rotation: 0 },
        { type: "invisible_wall_big", x: 59, y: 223, rotation: 0 },
        { type: "invisible_wall_small", x: 109, y: 240, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 130,
          y: 288,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_small", x: 153, y: 294, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 158,
          y: 249,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_small", x: 178, y: 222, rotation: 0 },
        { type: "invisible_wall_small", x: 197, y: 222, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 220,
          y: 295,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_big", x: 449, y: 221, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 378,
          y: 295,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_big", x: -50, y: 73, rotation: 0 },
        { type: "invisible_wall_big", x: 99, y: 73, rotation: 0 },
        { type: "invisible_wall_big", x: 268, y: 73, rotation: 0 },
        { type: "invisible_wall_big", x: 375, y: 73, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 445,
          y: 47,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_small", x: 467, y: 119, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 172,
          y: 45,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_small",
          x: 209,
          y: 45,
          rotation: 1.5707963267948966,
        },
        { type: "latch1", x: 195, y: 80, rotation: 0 },
        { type: "latch2", x: 123, y: 259, rotation: 0 },
        { type: "log_lvl13", x: 144, y: 209, rotation: 0 },
        { type: "btn2", x: 271, y: 76, rotation: 3.141592653589793 },
        { type: "trolley_play", x: 271, y: 65, rotation: 0 },
        {
          type: "button_red",
          x: 343,
          y: 53,
          rotation: 0,
          custom: "buttonBridge",
        },
        {
          type: "button_red",
          x: 423,
          y: 53,
          rotation: 0,
          custom: "buttonSpring",
        },
        { type: "spring_lvl8", x: 429, y: 87, rotation: -1.5707963267948966 },
        { type: "bridge_lvl13", x: 312, y: 40, rotation: 0 },
        { type: "trolley", x: 342, y: 230, rotation: 0 },
        { type: "trolley_play", x: 342, y: 228, rotation: 0 },
        { type: "earth_lvl13", x: 312, y: 39, rotation: 0 },
        { type: "beetle", x: -50, y: 90, rotation: 0 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube1", x: 26, y: 70, rotation: 0 },
        { type: "tube2", x: 449, y: 243, rotation: 0 },
        { type: "invisible_wall_big", x: 69, y: 101, rotation: 0 },
        { type: "invisible_wall_big", x: 115, y: 167, rotation: 0 },
        { type: "invisible_wall_big", x: -31, y: 167, rotation: 0 },
        { type: "invisible_wall_small", x: 262, y: 168, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 192,
          y: 245,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_big",
          x: 239,
          y: 240,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_small", x: 213, y: 275, rotation: 0 },
        { type: "invisible_wall_big", x: 352, y: 277, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 277,
          y: 240,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_big", x: 455, y: 277, rotation: 0 },
        { type: "invisible_wall_big", x: 472, y: 89, rotation: 0 },
        { type: "invisible_wall_small", x: 371, y: 167, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 348,
          y: 192,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_small",
          x: 414,
          y: 140,
          rotation: 1.5707963267948966,
        },
        { type: "bridge_lvl14", x: 381, y: 175, rotation: 0 },
        { type: "earth_lvl14", x: 381.5, y: 175, rotation: 0 },
        { type: "lever", x: 369, y: 212, rotation: 0, custom: "no_static" },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube1", x: 294, y: 248, rotation: 0 },
        { type: "tube2", x: 470, y: 118, rotation: 0 },
        { type: "invisible_wall_big", x: 145, y: 283, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 236,
          y: 257,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_small",
          x: 70,
          y: 257,
          rotation: 1.5707963267948966,
        },
        { type: "Lift", x: 369.5, y: 372, rotation: 0 },
        { type: "invisible_wall_small", x: 245, y: 283, rotation: 0 },
        { type: "invisible_wall_small", x: 295, y: 283, rotation: 0 },
        { type: "invisible_wall_small", x: 310, y: 283, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 401,
          y: 223,
          rotation: 1.5707963267948966,
          custom: "wall",
        },
        { type: "invisible_wall_big", x: 474, y: 151, rotation: 0 },
        { type: "wheel", x: 179, y: 92, rotation: 0 },
        { type: "toy3", x: 178, y: 55, rotation: 0 },
        { type: "toy4", x: 224.5, y: 83.5, rotation: 0 },
        { type: "toy2", x: 178.5, y: 135.5, rotation: 0 },
        { type: "toy1", x: 133, y: 93, rotation: 0 },
        {
          type: "lever",
          x: 79,
          y: 61,
          rotation: 3.141592653589793,
          custom: "no_static_no_cover",
        },
        {
          type: "button_blue_down",
          x: 78,
          y: 97,
          rotation: 3.141592653589793,
          custom: "button_up_no_hint",
        },
        {
          type: "button_blue_down",
          x: 78,
          y: 123,
          rotation: 0,
          custom: "button_down_no_hint",
        },
        { type: "button_red", x: 423.5, y: 184, rotation: 0 },
        { type: "hunter1", x: 61, y: 203, rotation: 0 },
        { type: "earth_lvl15", x: 261, y: 255, rotation: 0 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube1", x: 127, y: 240, rotation: 0 },
        { type: "tube2", x: 453, y: 239, rotation: 0 },
        { type: "invisible_wall_big", x: 168, y: 274, rotation: 0 },
        { type: "invisible_wall_big", x: 318, y: 274, rotation: 0 },
        { type: "invisible_wall_big", x: 468, y: 274, rotation: 0 },
        { type: "invisible_wall_big", x: 27, y: 126, rotation: 0 },
        { type: "lever", x: 195, y: 35, rotation: 1.5707963267948966 },
        { type: "bridge1_lvl16", x: 159, y: 60, rotation: 0 },
        { type: "cover_lvl16", x: 159, y: 2, rotation: 0 },
        { type: "button_red", x: 68, y: 164, rotation: 0 },
        { type: "bridge2_lvl16", x: 65, y: 132, rotation: 0 },
        { type: "earth_lvl16", x: 59, y: 134, rotation: 0 },
        { type: "extraterrestrial", x: 124, y: 186, rotation: 0 },
        { type: "invisible_wall_big", x: 182, y: 206, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 283,
          y: 209,
          rotation: 0.12217304763960307,
        },
        { type: "ufo_light", x: 361, y: 198, rotation: 0 },
        {
          type: "teleport_orange",
          x: 227,
          y: 175,
          rotation: 0,
          custom: "teleport11",
        },
        {
          type: "teleport_orange",
          x: 50,
          y: 60,
          rotation: -1.5707963267948966,
          custom: "teleport12",
        },
        {
          type: "teleport_blue",
          x: 181,
          y: 100,
          rotation: 0,
          custom: "teleport21",
        },
        {
          type: "teleport_blue",
          x: 285,
          y: 140,
          rotation: -1.5707963267948966,
          custom: "teleport22",
        },
        { type: "back_orange1", x: 259, y: 174, rotation: 0 },
        { type: "back_orange2", x: 52, y: 47, rotation: 0 },
        { type: "back_blue1", x: 195, y: 100, rotation: 0 },
        { type: "back_blue2", x: 285, y: 123, rotation: 0 },
        { type: "ufo", x: 361, y: 104, rotation: 0 },
        { type: "invisible_wall_small", x: 198, y: 127, rotation: 0 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube1", x: 30, y: 134, rotation: 0 },
        { type: "tube2", x: 448, y: 94, rotation: 0 },
        { type: "invisible_wall_big", x: 139, y: 167, rotation: 0 },
        { type: "invisible_wall_big", x: -11, y: 167, rotation: 0 },
        { type: "invisible_wall_big", x: 356, y: 125, rotation: 0 },
        { type: "invisible_wall_big", x: 505, y: 125, rotation: 0 },
        { type: "invisible_wall_big", x: 139, y: 249, rotation: 0 },
        { type: "invisible_wall_big", x: -11, y: 249, rotation: 0 },
        { type: "invisible_wall_small", x: 309, y: 249, rotation: 0 },
        { type: "Lift", x: 248, y: 337, rotation: 0 },
        { type: "invisible_wall_big", x: 469, y: 249, rotation: 0 },
        { type: "invisible_wall_small", x: 441, y: 190, rotation: 1.3 },
        { type: "invisible_wall_small", x: 473, y: 222, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 280,
          y: 153,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_small",
          x: 280,
          y: 203,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_big", x: 376, y: 157, rotation: 0 },
        { type: "shutter", x: 246, y: 36, rotation: 0 },
        { type: "shutter", x: 371, y: 36, rotation: 0 },
        { type: "holder", x: 250, y: -2, rotation: 0 },
        { type: "holder", x: 367, y: -2, rotation: 0 },
        { type: "bridge_lvl17", x: 288, y: 38, rotation: 0 },
        { type: "bridge_lvl17", x: 329, y: 38, rotation: 0 },
        { type: "button_red", x: 250, y: 37, rotation: 0, custom: "button0" },
        { type: "button_red", x: 367, y: 37, rotation: 0, custom: "button1" },
        { type: "btn2", x: 162, y: 164, rotation: 0 },
        { type: "btn2", x: 193, y: 251, rotation: 0 },
        { type: "button_green", x: 368, y: 162, rotation: 0 },
        { type: "spring_lvl17", x: 367, y: 259, rotation: 0 },
        {
          type: "button_red",
          x: 367,
          y: 278,
          rotation: 0,
          custom: "button_spring",
        },
        { type: "thing_with_lamps", x: 310, y: 9, rotation: 0 },
        { type: "caterpillar", x: -50, y: 235, rotation: 0 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "entrance_lvl18", x: 107, y: 201, rotation: 0 },
        { type: "tube2", x: 448, y: 200, rotation: 0 },
        { type: "invisible_wall_big", x: 78, y: 233, rotation: 0 },
        {
          type: "invisible_wall_small",
          x: 153,
          y: 257,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_small",
          x: 145,
          y: 262,
          rotation: 0,
          restitution: 0.5,
        },
        {
          type: "invisible_wall_big",
          x: 168,
          y: 336,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_big",
          x: 215,
          y: 348,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_big",
          x: 248,
          y: 348,
          rotation: 1.5707963267948966,
        },
        { type: "invisible_wall_small", x: 218, y: 298, rotation: 1.5 },
        { type: "invisible_wall_small", x: 246, y: 298, rotation: -1.5 },
        {
          type: "invisible_wall_small",
          x: 74,
          y: 137,
          rotation: 1.2000000000000004,
        },
        {
          type: "invisible_wall_small",
          x: 59,
          y: 98,
          rotation: 1.2000000000000004,
        },
        {
          type: "invisible_wall_big",
          x: 313,
          y: 305,
          rotation: 1.5707963267948966,
          friction: 0.01,
        },
        { type: "invisible_wall_big", x: 385, y: 233, rotation: 0 },
        { type: "invisible_wall_small", x: 485, y: 233, rotation: 0 },
        { type: "saw", x: 355, y: 145, rotation: 0 },
        { type: "log1_lvl18", x: 322, y: 80, rotation: -0.2 },
        { type: "locker", x: 75, y: 99, rotation: 0 },
        { type: "bollMc", x: 77, y: 93, rotation: 0, friction: 0.31 },
        { type: "tree", x: 148, y: 165, rotation: 0.56 },
        { type: "woodpecker", x: 181, y: 48, rotation: 0 },
        { type: "question_mark", x: 235, y: 20, rotation: 0 },
        { type: "bough", x: 146, y: 24, rotation: 0 },
        { type: "tree", x: 233, y: 337, rotation: Math.PI / 2 },
        { type: "tree", x: 218, y: 303, rotation: Math.PI / 2 },
        { type: "tree", x: 247, y: 303, rotation: Math.PI / 2 },
      ],
      joints: [],
    },
    {
      objects: [
        { type: "tube1", x: 31, y: 178, rotation: 0, custom: "true" },
        { type: "invisible_wall_big", x: 50, y: 211, rotation: 0 },
        { type: "invisible_wall_big", x: 448, y: 275, rotation: 0 },
        { type: "invisible_wall_small", x: 279, y: 82, rotation: 0 },
        { type: "invisible_wall_big", x: 323, y: 71, rotation: -0.33 },
        {
          type: "invisible_wall_big",
          x: 187,
          y: 283,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_big",
          x: 199,
          y: 283,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_big",
          x: 215,
          y: 296,
          rotation: 1.5707963267948966,
          custom: "sleep",
        },
        {
          type: "invisible_wall_big",
          x: 205,
          y: 294,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_big",
          x: 193,
          y: 283,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_big",
          x: 123,
          y: 284,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_small",
          x: 380,
          y: 245,
          rotation: 1.5707963267948966,
          custom: "sleep",
        },
        { type: "lift_lvl19", x: 135, y: 12, rotation: 0 },
        { type: "tube2_lvl19", x: 430, y: 125, rotation: 0 },
        { type: "tube1_lvl19", x: 435, y: 227, rotation: 0, custom: !0 },
        {
          type: "bridge_lvl19",
          x: 156,
          y: 215,
          rotation: 0,
          custom: "bridge1",
        },
        { type: "bridge_lvl19", x: 225, y: 88, rotation: 0, custom: "bridge2" },
        { type: "moving_fence_lvl19", x: 296, y: 73, rotation: 0 },
        { type: "earth2_lvl19", x: 297.5, y: 88, rotation: 0 },
        { type: "swamp", x: 303, y: 290, rotation: 0 },
        { type: "bubble", x: 230, y: 263, rotation: 0 },
        { type: "eyes", x: 243, y: 275, rotation: 0 },
        { type: "monster", x: 345, y: 236, rotation: 0 },
        { type: "button_red", x: 323, y: 89, rotation: 0 },
        { type: "lever", x: 273, y: 118, rotation: 0, custom: "no_static" },
        { type: "earth1_lvl19", x: 240, y: 262.5, rotation: 0 },
        { type: "log_lvl19", x: 302, y: 176, rotation: 0 },
        { type: "barell", x: 314, y: 53, rotation: 0 },
        { type: "barell", x: 349, y: 42, rotation: 0, custom: "barell" },
        { type: "earth3_lvl19", x: 140, y: 14.5, rotation: 0 },
        { type: "earth4_lvl19", x: 433, y: 15, rotation: 0 },
      ],
      joints: [
        { type: 0, point1: { x: 310, y: 176 } },
        { type: 2, point1: { x: 135, y: 109 }, point2: { x: 135, y: 8 } },
        { type: 2, point1: { x: 136, y: 109 }, point2: { x: 136, y: 8 } },
        { type: 2, point1: { x: 435, y: 227 }, point2: { x: 435, y: 2 } },
        { type: 2, point1: { x: 436, y: 227 }, point2: { x: 436, y: 2 } },
      ],
    },
    {
      objects: [
        { type: "tube1", x: 30, y: 79, rotation: 0 },
        { type: "invisible_wall_big", x: 133, y: 112, rotation: 0 },
        { type: "invisible_wall_big", x: -17, y: 112, rotation: 0 },
        { type: "invisible_wall_big", x: 359, y: 112, rotation: 0 },
        { type: "invisible_wall_big", x: 509, y: 112, rotation: 0 },
        {
          type: "invisible_wall_big",
          x: 387,
          y: 246,
          rotation: 1.5707963267948966,
        },
        {
          type: "invisible_wall_big",
          x: 328,
          y: 325,
          rotation: 1.5707963267948966,
        },
        { type: "tube2", x: 464, y: 73, rotation: 0 },
        { type: "grandpa", x: 394, y: 91, rotation: 0 },
        { type: "conveyor", x: 72, y: 258, rotation: 0 },
        { type: "Lift", x: 246, y: 200, rotation: 0 },
        { type: "earth_lvl20", x: 246, y: 286.5, rotation: 0 },
        {
          type: "button_red",
          x: 176,
          y: 147,
          rotation: 0,
          custom: "button_catch",
        },
        { type: "catcher_lvl20", x: 130, y: 86, rotation: 0 },
        { type: "earth2_lvl20", x: 131, y: 73.5, rotation: 0 },
        { type: "spring_lvl20", x: 86, y: 163, rotation: 0, custom: "spring1" },
        {
          type: "spring_lvl20",
          x: 428,
          y: 177,
          rotation: 3.141592653589793,
          custom: "spring2",
        },
        { type: "spring_lvl8", x: 359, y: 254, rotation: 0, custom: "spring3" },
        {
          type: "button_red",
          x: 61,
          y: 163,
          rotation: 0,
          custom: "button_spring1",
        },
        {
          type: "button_red",
          x: 428,
          y: 177,
          rotation: 0,
          custom: "button_spring2",
        },
        {
          type: "button_red",
          x: 405,
          y: 272,
          rotation: 0,
          custom: "button_spring3",
        },
        {
          type: "button_red",
          x: 246,
          y: 270,
          rotation: 0,
          custom: "button_lift",
        },
      ],
      joints: [],
    },
  ],
  NONE = 0,
  BOX = 1,
  CIRCLE = 2,
  POLY = 3,
  NORMAL = 0,
  BOB = 1,
  PLATFORM = 4,
  stone_density = 6,
  stone_restitution = 0,
  stone_friction = 1,
  platform_density = 3e6,
  platform_restitution = -10,
  platform_friction = 0,
  obstacle_density = 1e4,
  obstacle_restitution = 0,
  obstacle_friction = 0,
  BOB_density = 10,
  BOB_restitution = 0,
  BOB_friction = 0,
  objects = [
    {
      name: "tube1",
      image: "tube1.png",
      width: 67,
      height: 74,
      frames: 1,
      bodyType: NONE,
      info: "entrance",
    },
    {
      name: "tube2",
      image: "tube2.png",
      width: 67,
      height: 74,
      frames: 1,
      bodyType: NONE,
      info: "destination",
    },
    {
      name: "invisible_wall_small",
      image: "invisible_wall_small.png",
      type: PLATFORM,
      width: 50,
      height: 5,
      bodyWidth: 50,
      bodyHeight: 5,
      frames: 1,
      bodyType: BOX,
      bodyPosCorrect: { x: 0, y: 0 },
      remove: !1,
      fixed: !0,
      info: "invisible",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "invisible_wall_big",
      image: "invisible_wall_big.png",
      type: PLATFORM,
      width: 150,
      height: 5,
      bodyWidth: 150,
      bodyHeight: 5,
      frames: 1,
      bodyType: BOX,
      bodyPosCorrect: { x: 0, y: 0 },
      remove: !1,
      fixed: !0,
      info: "invisible",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "lever",
      image: "lever.png",
      width: 46,
      height: 46,
      frames: 6,
      bodyType: NONE,
      info: "lever",
    },
    {
      name: "slider",
      image: "slider.png",
      width: 28,
      height: 28,
      bodyType: NONE,
      info: "slider",
    },
    {
      name: "Baraban",
      image: "Baraban.png",
      type: BOX,
      width: 75,
      height: 30,
      bodyWidth: 75,
      bodyHeight: 30,
      frames: 14,
      bodyType: BOX,
      bodyPosCorrect: { x: 0, y: 3 },
      remove: !1,
      fixed: !0,
      info: "Baraban",
      density: 0,
      restitution: 0,
      friction: 0,
    },
    {
      name: "button_blue_mid",
      image: "button_blue_mid.png",
      width: 15,
      height: 31,
      frames: 1,
      bodyType: NONE,
      info: "button_blue_mid",
    },
    {
      name: "button_blue_down",
      image: "button_blue_down.png",
      width: 30,
      height: 32,
      frames: 3,
      bodyType: NONE,
      info: "button_blue_down",
    },
    {
      name: "button_blue_left",
      image: "button_blue_left.png",
      width: 31,
      height: 30,
      frames: 3,
      bodyType: NONE,
      info: "button_blue_left",
    },
    {
      name: "button_red",
      image: "button_red.png",
      width: 30,
      height: 30,
      frames: 3,
      bodyType: NONE,
      info: "button_red",
    },
    {
      name: "lever_cover",
      image: "lever_cover.png",
      width: 29,
      height: 6,
      frames: 1,
      bodyType: NONE,
      info: "lever_cover",
    },
    {
      name: "trap",
      image: "trap.png",
      width: 190,
      height: 52,
      frames: 9,
      bodyType: NONE,
      info: "trap",
    },
    {
      name: "btn",
      image: "btn.png",
      width: 37,
      height: 12,
      frames: 2,
      bodyType: NONE,
      info: "btn",
    },
    {
      name: "btn2",
      image: "btn2.png",
      width: 43,
      height: 15,
      frames: 5,
      bodyType: NONE,
      info: "btn2",
    },
    {
      name: "btn3",
      image: "btn3.png",
      width: 28,
      height: 28,
      frames: 2,
      bodyType: NONE,
      info: "btn3",
    },
    {
      name: "Lift",
      image: "Lift.png",
      type: BOX,
      width: 67,
      height: 185,
      bodyWidth: 67,
      bodyHeight: 175,
      frames: 1,
      bodyType: BOX,
      bodyPosCorrect: { x: 0, y: -3 },
      fixed: !0,
      info: "Lift",
      density: 1e3 * platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "electricity_10",
      image: "electricity_10.png",
      width: 44,
      height: 42,
      frames: 10,
      bodyType: NONE,
      info: "electricity_10",
    },
    {
      name: "fan",
      image: "fan.png",
      width: 100,
      height: 226,
      frames: 8,
      rows: 4,
      columns: 2,
      bodyType: NONE,
      info: "fan_tiles",
    },
    {
      name: "caterpillar",
      image: "caterpillar_move1.png",
      width: 62,
      height: 36,
      bodyHeight: 13,
      bodyWidth: 50,
      bodyPosCorrect: { x: 3, y: 7 },
      bodyType: BOX,
      frames: 9,
      fixed: !1,
      info: "caterpillar",
      density: 11,
      restitution: BOB_restitution,
      friction: BOB_friction,
    },
    {
      name: "tip1",
      image: "hints/tip1.png",
      width: 135,
      height: 47,
      frames: 1,
      bodyType: NONE,
      info: "tip1",
    },
    {
      name: "tip2",
      image: "hints/tip2.png",
      width: 143,
      height: 34,
      frames: 1,
      bodyType: NONE,
      info: "tip2",
    },
    {
      name: "Lvl2_Hint1",
      image: "hints/Lvl2_Hint1.png",
      width: 187,
      height: 50,
      bodyType: NONE,
      info: "Lvl2_Hint1",
    },
    {
      name: "Lvl2_Hint2",
      image: "hints/Lvl2_Hint2.png",
      width: 143,
      height: 30,
      bodyType: NONE,
      info: "Lvl2_Hint2",
    },
    {
      name: "Lvl2_Hint3",
      image: "hints/Lvl2_Hint3.png",
      width: 120,
      height: 30,
      bodyType: NONE,
      info: "Lvl2_Hint3",
    },
    {
      name: "Lvl3_Hint1",
      image: "hints/Lvl3_Hint1.png",
      width: 130,
      height: 47,
      bodyType: NONE,
      info: "Lvl3_Hint1",
    },
    {
      name: "Lvl5_Hint1",
      image: "hints/Lvl5_Hint1.png",
      width: 179,
      height: 25,
      bodyType: NONE,
      info: "Lvl5_Hint1",
    },
    {
      name: "arrow_hint",
      image: "hints/arrow_hint.png",
      width: 22,
      height: 40,
      bodyType: NONE,
      info: "arrow_hint",
    },
    {
      name: "arrow_hint5",
      image: "hints/arrow_hint5.png",
      width: 47,
      height: 25,
      bodyType: NONE,
      info: "arrow_hint5",
    },
    {
      name: "question_mark",
      image: "hints/question_mark.png",
      width: 44,
      height: 22,
      bodyType: NONE,
      info: "question_mark",
    },
    {
      name: "earth_lvl1",
      image: "levels/01/earth_lvl1.png",
      width: 129,
      height: 22,
      bodyType: NONE,
      info: "earth_lvl1",
    },
    {
      name: "bridge_lvl2",
      image: "levels/02/Bridge.png",
      width: 58,
      height: 21,
      bodyWidth: 61,
      bodyHeight: 17,
      bodyType: BOX,
      fixed: !1,
      info: "bridge_lvl2",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "ButtonSystem",
      image: "levels/02/ButtonSystem.png",
      type: BOX,
      width: 35,
      height: 32,
      frames: 6,
      bodyType: NONE,
      info: "ButtonSystem",
    },
    {
      name: "bollMc",
      image: "levels/02/bollMc.png",
      type: BOX,
      width: 41,
      height: 40,
      bodyWidth: 35,
      bodyHeight: 35,
      frames: 1,
      bodyType: CIRCLE,
      bodyPosCorrect: { x: -1, y: -1 },
      fixed: !1,
      info: "bollMc",
      density: 35,
      restitution: 0.1,
      friction: 0.5,
    },
    {
      name: "Fire",
      image: "levels/02/Fire.png",
      width: 35,
      height: 58,
      frames: 10,
      bodyType: BOX,
      bodyPosCorrect: { x: 0, y: -2 },
      fixed: !0,
      info: "Fire",
      density: obstacle_density,
      restitution: obstacle_restitution,
      friction: obstacle_friction,
    },
    {
      name: "Neutral1",
      image: "levels/02/Neutral1.png",
      width: 58,
      height: 68,
      frames: 13,
      rows: 7,
      columns: 2,
      bodyType: NONE,
      info: "Enemy1_tiles",
    },
    {
      name: "Neutral2",
      image: "levels/02/Neutral2.png",
      width: 72,
      height: 86,
      frames: 11,
      rows: 5,
      columns: 3,
      bodyType: NONE,
      info: "Enemy2_tiles",
    },
    {
      name: "bridge_lvl3",
      image: "levels/03/bridge_lvl3.png",
      width: 33,
      height: 15,
      bodyHeight: 13,
      bodyType: BOX,
      fixed: !1,
      info: "bridge_lvl3",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "fence",
      image: "levels/03/fence.png",
      width: 238,
      height: 94,
      frames: 8,
      bodyType: NONE,
      info: "fence",
    },
    {
      name: "earth1_lvl3",
      image: "levels/03/earth1_lvl3.png",
      width: 37,
      height: 17,
      bodyType: NONE,
      info: "earth1_lvl3",
    },
    {
      name: "earth2_lvl3",
      image: "levels/03/earth2_lvl3.png",
      width: 38,
      height: 17,
      bodyType: NONE,
      info: "earth2_lvl3",
    },
    {
      name: "terminator_appear",
      image: "levels/03/terminator_appear.png",
      width: 146,
      height: 106,
      bodyWidth: 35,
      bodyHeight: 39,
      frames: 18,
      rows: 9,
      columns: 2,
      bodyType: CIRCLE,
      bodyPosCorrect: { x: 0, y: -4 },
      fixed: !1,
      density: BOB_density,
      restitution: BOB_restitution,
      friction: BOB_friction,
      info: "terminator_tiles",
    },
    {
      name: "btn_lvl3_green",
      image: "levels/03/btn_lvl3_green.png",
      width: 28,
      height: 28,
      frames: 2,
      bodyType: NONE,
      info: "btn_lvl3_green",
    },
    {
      name: "btn_lvl3_red",
      image: "levels/03/btn_lvl3_red.png",
      width: 28,
      height: 28,
      frames: 2,
      bodyType: NONE,
      info: "btn_lvl3_red",
    },
    {
      name: "doors_lvl3",
      image: "levels/03/doors_lvl3.png",
      width: 268,
      height: 108,
      frames: 8,
      bodyType: NONE,
      info: "doors_lvl3",
    },
    {
      name: "exit",
      image: "levels/03/exit.png",
      width: 38,
      height: 42,
      bodyType: NONE,
      info: "exit",
    },
    {
      name: "numbers_lvl3",
      image: "levels/03/numbers_lvl3.png",
      width: 147,
      height: 84,
      bodyType: NONE,
      info: "numbers_lvl3",
    },
    {
      name: "lava_lvl3",
      image: "levels/03/lava_lvl3.png",
      width: 66,
      height: 93,
      bodyType: NONE,
      info: "lava_lvl3",
    },
    {
      name: "bridge_lvl4",
      image: "levels/04/bridge_lvl4.png",
      width: 138,
      height: 17,
      bodyType: BOX,
      fixed: !0,
      info: "bridge_lvl4",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "earth_fixed",
      image: "levels/04/earth_fixed.png",
      width: 50,
      height: 88,
      bodyType: BOX,
      fixed: !0,
      info: "earth_fixed",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "earth_move",
      image: "levels/04/earth_move.png",
      width: 57,
      height: 155,
      bodyType: BOX,
      fixed: !0,
      info: "earth_move",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "log_lvl4",
      image: "levels/04/log_lvl4.png",
      width: 256,
      height: 60,
      bodyType: NONE,
      info: "log_lvl4",
    },
    {
      name: "hose",
      image: "levels/04/hose.png",
      width: 68,
      height: 52,
      frames: 9,
      bodyType: NONE,
      info: "hose",
    },
    {
      name: "antiant_anim",
      image: "levels/04/antiant_anim.png",
      width: 54,
      height: 62,
      frames: 15,
      bodyType: NONE,
      info: "antiant_anim",
    },
    {
      name: "ant",
      image: "levels/04/ant.png",
      width: 28,
      height: 28,
      bodyWidth: 18,
      frames: 9,
      bodyType: CIRCLE,
      bodyPosCorrect: { x: -5, y: 0 },
      fixed: !1,
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
      info: "ant",
    },
    {
      name: "fireball",
      image: "levels/05/fireball.png",
      width: 50,
      height: 51,
      bodyHeight: 49,
      bodyWidth: 49,
      bodyType: CIRCLE,
      fixed: !1,
      density: obstacle_density,
      restitution: 0.3,
      friction: obstacle_friction,
      info: "fireball",
    },
    {
      name: "earth1_lvl5",
      image: "levels/05/earth1_lvl5.png",
      width: 73,
      height: 33,
      bodyType: NONE,
      info: "earth1_lvl5",
    },
    {
      name: "earth2_lvl5",
      image: "levels/05/earth2_lvl5.png",
      width: 64,
      height: 43,
      bodyType: NONE,
      info: "earth2_lvl5",
    },
    {
      name: "bridge_lvl5",
      image: "levels/05/bridge_lvl5.png",
      width: 55,
      height: 15,
      bodyHeight: 14,
      bodyType: BOX,
      fixed: !0,
      info: "bridge_lvl5",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "moving_fence",
      image: "levels/05/moving_fence.png",
      width: 53,
      height: 37,
      frames: 6,
      bodyType: POLY,
      points: [
        [
          [-13, -18],
          [-5, 18],
          [-26, 3],
        ],
      ],
      fixed: !0,
      density: obstacle_density,
      restitution: obstacle_restitution,
      friction: obstacle_friction,
      info: "moving_fence",
    },
    {
      name: "bridge_lvl6",
      image: "levels/06/bridge_lvl6.png",
      width: 47,
      height: 18,
      bodyHeight: 15,
      bodyType: BOX,
      fixed: !0,
      info: "bridge_lvl6",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "lift_lvl6",
      image: "levels/06/lift_lvl6.png",
      width: 68,
      height: 200,
      bodyType: POLY,
      points: [
        [
          [-34, -100],
          [34, -100],
          [34, -62],
          [-34, -62],
        ],
        [
          [-32, -5],
          [32, -5],
          [32, 100],
          [-32, 100],
        ],
      ],
      fixed: !0,
      info: "lift_lvl6",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "spring_lvl6",
      image: "levels/06/spring_lvl6.png",
      width: 72,
      height: 96,
      bodyWidth: 45,
      bodyHeight: 55,
      frames: 7,
      bodyPosCorrect: { x: 3, y: 15 },
      bodyType: BOX,
      fixed: !0,
      info: "spring_lvl6",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "earth_lvl6",
      image: "levels/06/earth_lvl6.png",
      width: 73,
      height: 26,
      bodyType: NONE,
      info: "earth_lvl6",
    },
    {
      name: "indicator_lvl6",
      image: "levels/06/indicator_lvl6.png",
      width: 12,
      height: 12,
      frames: 2,
      bodyType: NONE,
      info: "indicator_lvl6",
    },
    {
      name: "magnet",
      image: "levels/07/magnet.png",
      width: 56,
      height: 60,
      columns: 2,
      rows: 15,
      frames: 29,
      bodyType: NONE,
      info: "magnet_tiles",
    },
    {
      name: "stripes",
      image: "levels/07/stripes.png",
      width: 12,
      height: 28,
      frames: 5,
      bodyType: NONE,
      info: "stripes",
    },
    {
      name: "wire_lvl7",
      image: "levels/07/wire_lvl7.png",
      width: 65,
      height: 72,
      frames: 10,
      bodyType: NONE,
      info: "wire_lvl7",
    },
    {
      name: "ball_lvl7",
      image: "levels/07/ball_lvl7.png",
      width: 43,
      height: 46,
      bodyWidth: 40,
      bodyPosCorrect: { x: 0, y: 3 },
      bodyType: CIRCLE,
      fixed: !1,
      density: 1e3,
      restitution: 0.1,
      friction: 0.4,
      info: "ball_lvl7",
    },
    {
      name: "rope_lvl7",
      image: "levels/07/rope_lvl7.png",
      width: 4,
      height: 7,
      bodyType: BOX,
      fixed: !1,
      density: 9,
      restitution: 0.1,
      friction: 0.1,
      info: "rope_lvl7",
    },
    {
      name: "bridge_lvl7",
      image: "levels/07/bridge_lvl7.png",
      width: 18,
      height: 61,
      bodyType: BOX,
      fixed: !0,
      info: "bridge_lvl7",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "earth_lvl7",
      image: "levels/07/earth_lvl7.png",
      width: 24,
      height: 63,
      bodyType: NONE,
      info: "earth_lvl7",
    },
    {
      name: "ball_holder",
      image: "levels/07/ball_holder.png",
      width: 72,
      height: 55,
      bodyType: NONE,
      info: "ball_holder",
    },
    {
      name: "skeleton",
      image: "levels/08/skeleton.png",
      width: 48,
      height: 52,
      bodyWidth: 38,
      bodyPosCorrect: { x: -9, y: -3 },
      frames: 7,
      bodyType: CIRCLE,
      fixed: !1,
      density: 10,
      restitution: BOB_restitution,
      friction: BOB_friction,
      info: "skeleton",
    },
    {
      name: "spring_lvl8",
      image: "levels/08/spring_lvl8.png",
      width: 56,
      height: 62,
      bodyWidth: 52,
      bodyHeight: 40,
      frames: 6,
      bodyPosCorrect: { x: 0, y: 13 },
      bodyType: BOX,
      fixed: !0,
      info: "spring_lvl8",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "box_lvl8",
      image: "levels/08/box_lvl8.png",
      width: 73,
      height: 46,
      bodyType: NONE,
      info: "box_lvl8",
    },
    {
      name: "link_lvl8",
      image: "levels/08/link_lvl8.png",
      width: 12,
      height: 12,
      bodyType: NONE,
      info: "link_lvl8",
    },
    {
      name: "earth_lvl8",
      image: "levels/08/earth_lvl8.png",
      width: 33,
      height: 33,
      bodyType: NONE,
      info: "earth_lvl8",
    },
    {
      name: "bridge_lvl8",
      image: "levels/08/bridge_lvl8.png",
      width: 19,
      height: 76,
      bodyType: BOX,
      fixed: !0,
      info: "bridge_lvl8",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "bridge2_lvl8",
      image: "levels/08/bridge2_lvl8.png",
      width: 148,
      height: 15,
      bodyType: BOX,
      fixed: !0,
      info: "bridge2_lvl8",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "trampoline",
      image: "levels/09/trampoline.png",
      width: 57,
      height: 38,
      bodyWidth: 52,
      bodyHeight: 32,
      frames: 6,
      bodyType: BOX,
      fixed: !0,
      info: "trampoline",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "fly_lvl9",
      image: "levels/09/fly_lvl9.png",
      width: 46,
      height: 36,
      frames: 11,
      bodyType: NONE,
      info: "fly_lvl9",
    },
    {
      name: "fire_lvl9",
      image: "levels/09/fire_lvl9.png",
      width: 30,
      height: 90,
      frames: 9,
      bodyType: NONE,
      info: "fire_lvl9",
    },
    {
      name: "bbq",
      image: "levels/09/bbq.png",
      width: 20,
      height: 144,
      bodyType: NONE,
      info: "bbq",
    },
    {
      name: "earth_lvl10",
      image: "levels/10/earth_lvl10.png",
      width: 68,
      height: 30,
      bodyType: NONE,
      info: "earth_lvl10",
    },
    {
      name: "fan_lvl10",
      image: "levels/10/fan_lvl10.png",
      width: 55,
      height: 168,
      bodyType: NONE,
      info: "fan_lvl10",
    },
    {
      name: "ant_lvl11",
      image: "levels/11/ant_lvl11.png",
      width: 26,
      height: 28,
      frames: 12,
      bodyType: NONE,
      info: "ant_lvl11",
    },
    {
      name: "cannon",
      image: "levels/11/cannon.png",
      width: 98,
      height: 60,
      frames: 7,
      bodyType: NONE,
      info: "cannon",
    },
    {
      name: "catcher",
      image: "levels/11/catcher.png",
      width: 14,
      height: 9,
      bodyType: BOX,
      fixed: !1,
      density: 50,
      restitution: 0.1,
      friction: 0.1,
      info: "catcher",
    },
    {
      name: "dart",
      image: "levels/11/dart.png",
      width: 51,
      height: 9,
      bodyType: NONE,
      info: "dart",
    },
    {
      name: "flap",
      image: "levels/11/flap.png",
      width: 30,
      height: 28,
      frames: 10,
      bodyType: NONE,
      info: "flap",
    },
    {
      name: "wall1",
      image: "levels/11/wall1.png",
      width: 228,
      height: 176,
      bodyHeight: 174,
      bodyType: BOX,
      fixed: !0,
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
      info: "wall1",
    },
    {
      name: "wall2",
      image: "levels/11/wall2.png",
      width: 228,
      height: 176,
      bodyWidth: 220,
      bodyHeight: 173,
      bodyType: BOX,
      fixed: !0,
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
      info: "wall2",
    },
    {
      name: "earth_lvl11",
      image: "levels/11/earth_lvl11.png",
      width: 480,
      height: 181,
      bodyType: NONE,
      info: "earth_lvl11",
    },
    {
      name: "rope_lvl11",
      image: "levels/11/rope_lvl11.png",
      width: 8,
      height: 15,
      bodyWidth: 6,
      bodyType: BOX,
      fixed: !1,
      density: 9,
      restitution: 0.1,
      friction: 0.1,
      info: "rope_lvl11",
    },
    {
      name: "danger",
      image: "levels/11/danger.png",
      width: 152,
      height: 72,
      bodyType: NONE,
      info: "danger",
    },
    {
      name: "crane",
      image: "levels/12/crane.png",
      width: 66,
      height: 34,
      frames: 6,
      bodyType: NONE,
      info: "crane",
    },
    {
      name: "pump_down",
      image: "levels/12/pump_down.png",
      width: 28,
      height: 41,
      bodyType: NONE,
      info: "pump_down",
    },
    {
      name: "pump_up",
      image: "levels/12/pump_up.png",
      width: 31,
      height: 66,
      bodyType: NONE,
      info: "pump_up",
    },
    {
      name: "box_lvl12",
      image: "levels/12/box_lvl12.png",
      width: 55,
      height: 55,
      bodyWidth: 52,
      bodyHeight: 52,
      bodyType: BOX,
      fixed: !1,
      info: "box_lvl12",
      density: 1e3,
      restitution: 0.1,
      friction: 0.5,
    },
    {
      name: "ball1",
      image: "levels/12/ball1.png",
      width: 68,
      height: 142,
      bodyWidth: 31,
      bodyHeight: 31,
      bodyPosCorrect: { x: 0, y: -31 },
      frames: 7,
      bodyType: CIRCLE,
      fixed: !1,
      info: "ball",
      density: obstacle_density,
      restitution: 0.3,
      friction: 0.1,
    },
    {
      name: "basket_invisible",
      image: "levels/12/basket_invisible.png",
      width: 64,
      height: 17,
      bodyHeight: 11,
      bodyWidth: 55,
      frames: 1,
      bodyType: BOX,
      fixed: !1,
      info: "basket_invisible",
      density: obstacle_density,
      restitution: obstacle_restitution,
      friction: obstacle_friction,
    },
    {
      name: "beetle",
      image: "levels/13/beetle.png",
      width: 58,
      height: 48,
      bodyWidth: 43,
      frames: 9,
      bodyType: CIRCLE,
      fixed: !1,
      density: 1,
      restitution: 0.2,
      friction: 0.6,
      info: "beetle",
    },
    {
      name: "bridge_lvl13",
      image: "levels/13/bridge_lvl13.png",
      width: 18,
      height: 62,
      bodyType: BOX,
      fixed: !0,
      info: "bridge_lvl13",
      density: obstacle_density,
      restitution: obstacle_restitution,
      friction: obstacle_friction,
    },
    {
      name: "trolley",
      image: "levels/13/trolley.png",
      width: 62,
      height: 24,
      bodyType: BOX,
      fixed: !0,
      info: "trolley",
      density: obstacle_density,
      restitution: obstacle_restitution,
      friction: obstacle_friction,
    },
    {
      name: "log_lvl13",
      image: "levels/13/log_lvl13.png",
      width: 17,
      height: 75,
      bodyHeight: 72,
      bodyPosCorrect: { x: 0, y: 2 },
      bodyType: BOX,
      fixed: !1,
      info: "log_lvl13",
      density: 100,
      restitution: 0.2,
      friction: 0.01,
    },
    {
      name: "latch1",
      image: "levels/13/latch1.png",
      width: 38,
      height: 61,
      bodyType: POLY,
      points: [
        [
          [-18, -28],
          [11, -28],
          [11, -13],
          [-18, -13],
        ],
        [
          [-18, -28],
          [-4, -28],
          [-4, 30],
          [-18, 30],
        ],
      ],
      fixed: !0,
      info: "latch1",
      density: 10,
      restitution: 0.2,
      friction: 0.5,
    },
    {
      name: "latch2",
      image: "levels/13/latch2.png",
      width: 61,
      height: 34,
      bodyType: POLY,
      points: [
        [
          [-30, -12],
          [30, -12],
          [30, 2],
          [-30, 2],
        ],
        [
          [-30, -12],
          [-16, -12],
          [-16, 17],
          [-30, 17],
        ],
      ],
      fixed: !0,
      info: "latch2",
      density: 10,
      restitution: 0.2,
      friction: 0.01,
    },
    {
      name: "earth_lvl13",
      image: "levels/13/earth_lvl13.png",
      width: 38,
      height: 78,
      bodyType: NONE,
      info: "earth_lvl13",
    },
    {
      name: "trolley_play",
      image: "levels/13/trolley_play.png",
      width: 6,
      height: 11,
      frames: 2,
      bodyType: NONE,
      info: "trolley_play",
    },
    {
      name: "earth_lvl14",
      image: "levels/14/earth_lvl14.png",
      width: 76,
      height: 28,
      bodyType: NONE,
      info: "earth_lvl14",
    },
    {
      name: "bridge_lvl14",
      image: "levels/14/bridge_lvl14.png",
      width: 67,
      height: 19,
      bodyHeight: 18,
      bodyType: BOX,
      fixed: !0,
      info: "bridge_lvl14",
      density: obstacle_density,
      restitution: obstacle_restitution,
      friction: obstacle_friction,
    },
    {
      name: "igor",
      image: "levels/14/igor1.png",
      width: 50,
      height: 46,
      bodyWidth: 36,
      frames: 8,
      bodyType: CIRCLE,
      bodyPosCorrect: { x: -4, y: -4 },
      fixed: !1,
      density: BOB_density,
      restitution: BOB_restitution,
      friction: BOB_friction,
      info: "igor",
    },
    {
      name: "dima",
      image: "levels/14/dima1.png",
      width: 52,
      height: 42,
      bodyWidth: 36,
      frames: 8,
      bodyType: CIRCLE,
      bodyPosCorrect: { x: -2, y: -3 },
      fixed: !1,
      density: BOB_density,
      restitution: BOB_restitution,
      friction: BOB_friction,
      info: "dima",
    },
    {
      name: "jeka",
      image: "levels/14/jeka1.png",
      width: 56,
      height: 48,
      bodyWidth: 37,
      frames: 8,
      bodyType: CIRCLE,
      bodyPosCorrect: { x: 4, y: 1 },
      fixed: !1,
      density: BOB_density,
      restitution: BOB_restitution,
      friction: BOB_friction,
      info: "jeka",
    },
    {
      name: "bullet",
      image: "levels/15/bullet.png",
      width: 50,
      height: 10,
      frames: 11,
      bodyType: NONE,
      info: "bullet",
    },
    {
      name: "earth_lvl15",
      image: "levels/15/earth_lvl15.png",
      width: 63,
      height: 56,
      bodyType: NONE,
      info: "earth_lvl15",
    },
    {
      name: "hunter1",
      image: "levels/15/hunter1.png",
      width: 70,
      height: 58,
      frames: 7,
      bodyType: NONE,
      info: "hunter1",
    },
    {
      name: "toy1",
      image: "levels/15/toy1.png",
      width: 28,
      height: 43,
      bodyType: POLY,
      points: [
        [
          [-5, -20],
          [5, -20],
          [13.5, -12],
          [13.5, 12],
          [5, 20],
          [-5, 20],
          [-13.5, 12],
          [-13.5, -12],
        ],
      ],
      fixed: !1,
      info: "toy",
      density: 1,
      restitution: 0.01,
      friction: 0.2,
    },
    {
      name: "toy2",
      image: "levels/15/toy2.png",
      width: 49,
      height: 40,
      bodyType: NONE,
      points: [
        [
          [-24, -20],
          [3, -20],
          [3, 8],
          [-24, 8],
        ],
        [
          [-24, 8],
          [24, 8],
          [24, 20],
          [-24, 20],
        ],
        [
          [15, -20],
          [24, -20],
          [24, 8],
          [15, 8],
        ],
      ],
      fixed: !1,
      info: "toy",
      density: 10,
      restitution: 0.01,
      friction: 0.2,
    },
    {
      name: "toy3",
      image: "levels/15/toy3.png",
      width: 48,
      height: 41,
      bodyType: POLY,
      points: [
        [
          [-24, -20],
          [-16, -20],
          [-16, -1],
          [-24, -1],
        ],
        [
          [-16, -12],
          [-5, -12],
          [-5, -1],
          [-16, -1],
        ],
        [
          [-5, -20],
          [24, -20],
          [24, -1],
          [-5, -1],
        ],
        [
          [6, -1],
          [14, -1],
          [14, 16],
          [10, 21],
          [6, 16],
        ],
      ],
      fixed: !1,
      info: "toy",
      density: 10,
      restitution: 0.01,
      friction: 0.2,
    },
    {
      name: "toy4",
      image: "levels/15/toy4.png",
      width: 39,
      height: 39,
      bodyType: POLY,
      points: [
        [
          [-19, -13],
          [-14, -13],
          [-14, 12],
          [-19, 12],
        ],
        [
          [-16, 12],
          [-8, 12],
          [-8, 19],
          [-16, 17],
        ],
        [
          [-14, 5],
          [19, 5],
          [19, 12],
          [-14, 12],
        ],
        [
          [13, -19],
          [19, -19],
          [19, 5],
          [13, 5],
        ],
      ],
      fixed: !1,
      info: "toy",
      density: 10,
      restitution: 0.01,
      friction: 0.2,
    },
    {
      name: "wheel",
      image: "levels/15/wheel.png",
      width: 100,
      height: 101,
      bodyWidth: 13,
      info: "wheel",
      bodyType: NONE,
    },
    {
      name: "bridge1_lvl16",
      image: "levels/16/bridge1_lvl16.png",
      width: 16,
      height: 118,
      bodyType: BOX,
      fixed: !0,
      info: "bridge1_lvl16",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "bridge2_lvl16",
      image: "levels/16/bridge2_lvl16.png",
      width: 84,
      height: 17,
      bodyType: BOX,
      fixed: !0,
      info: "bridge2_lvl16",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "cover_lvl16",
      image: "levels/16/cover_lvl16.png",
      width: 37,
      height: 6,
      bodyType: NONE,
      info: "cover_lvl16",
    },
    {
      name: "earth_lvl16",
      image: "levels/16/earth_lvl16.png",
      width: 85,
      height: 24,
      bodyType: NONE,
      info: "earth_lvl16",
    },
    {
      name: "ufo",
      image: "levels/16/ufo.png",
      width: 88,
      height: 74,
      bodyType: NONE,
      info: "ufo",
    },
    {
      name: "back_blue1",
      image: "levels/16/back_blue1.png",
      width: 28,
      height: 74,
      bodyType: NONE,
      info: "back_blue1",
    },
    {
      name: "back_blue2",
      image: "levels/16/back_blue2.png",
      width: 71,
      height: 40,
      bodyType: NONE,
      info: "back_blue2",
    },
    {
      name: "back_orange1",
      image: "levels/16/back_orange1.png",
      width: 64,
      height: 74,
      bodyType: NONE,
      info: "back_orange1",
    },
    {
      name: "back_orange2",
      image: "levels/16/back_orange2.png",
      width: 66,
      height: 27,
      bodyType: NONE,
      info: "back_orange2",
    },
    {
      name: "ufo_light",
      image: "levels/16/ufo_light.png",
      width: 82,
      height: 158,
      frames: 28,
      rows: 6,
      columns: 5,
      bodyType: NONE,
      info: "ufo_light_tiles",
    },
    {
      name: "teleport_orange",
      image: "levels/16/teleport_orange.png",
      width: 32,
      height: 108,
      frames: 18,
      rows: 9,
      columns: 2,
      bodyType: NONE,
      info: "teleport_tiles",
    },
    {
      name: "teleport_blue",
      image: "levels/16/teleport_blue.png",
      width: 32,
      height: 108,
      frames: 18,
      rows: 9,
      columns: 2,
      bodyType: NONE,
      info: "teleport_tiles",
    },
    {
      name: "extraterrestrial",
      image: "levels/16/extraterrestrial.png",
      width: 54,
      height: 42,
      bodyWidth: 36,
      frames: 8,
      bodyType: CIRCLE,
      bodyPosCorrect: { x: 0, y: 0 },
      fixed: !1,
      density: BOB_density,
      restitution: BOB_restitution,
      friction: BOB_friction,
      info: "extraterrestrial",
    },
    {
      name: "bridge_lvl17",
      image: "levels/17/bridge_lvl17.png",
      width: 18,
      height: 168,
      bodyType: BOX,
      fixed: !0,
      info: "bridge_lvl17",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "holder",
      image: "levels/17/holder.png",
      width: 33,
      height: 107,
      bodyType: NONE,
      info: "holder",
    },
    {
      name: "shutter",
      image: "levels/17/shutter.png",
      width: 70,
      height: 72,
      frames: 8,
      bodyType: NONE,
      info: "shutter",
    },
    {
      name: "thing_with_lamps",
      image: "levels/17/thing_with_lamps.png",
      width: 72,
      height: 19,
      bodyType: NONE,
      info: "thing_with_lamps",
    },
    {
      name: "button_green",
      image: "levels/17/button_green.png",
      width: 37,
      height: 14,
      frames: 10,
      bodyType: NONE,
      info: "button_green",
    },
    {
      name: "spring_lvl17",
      image: "levels/17/spring_lvl17.png",
      width: 48,
      height: 62,
      bodyWidth: 54,
      bodyHeight: 43,
      frames: 12,
      rows: 6,
      columns: 2,
      bodyType: BOX,
      bodyPosCorrect: { x: 0, y: 9 },
      fixed: !0,
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
      info: "spring_lvl17_tiles",
    },
    {
      name: "locker",
      image: "levels/18/locker.png",
      width: 43,
      height: 65,
      bodyType: NONE,
      info: "locker",
    },
    {
      name: "saw",
      image: "levels/18/saw.png",
      width: 95,
      height: 24,
      bodyType: NONE,
      info: "saw",
    },
    {
      name: "log2_lvl18",
      image: "levels/18/log2_lvl18.png",
      width: 18,
      height: 77,
      bodyHeight: 74,
      bodyType: BOX,
      fixed: !1,
      info: "log2_lvl18",
      density: 100,
      restitution: 0.01,
      friction: 0.15,
    },
    {
      name: "log1_lvl18",
      image: "levels/18/log1_lvl18.png",
      width: 19,
      height: 149,
      bodyHeight: 145,
      bodyWidth: 17,
      bodyType: BOX,
      fixed: !1,
      info: "log1_lvl18",
      density: 5,
      restitution: 0.01,
      friction: 0.01,
    },
    {
      name: "tree",
      image: "levels/18/tree.png",
      width: 30,
      height: 13,
      fixed: !0,
      bodyType: BOX,
      density: platform_density,
      restitution: 0.1,
      friction: 0.1,
      info: "tree_invisible",
    },
    {
      name: "entrance_lvl18",
      image: "levels/18/tree.png",
      width: 30,
      height: 13,
      bodyType: NONE,
      info: "entrance_lvl18_invisible",
    },
    {
      name: "bough",
      image: "levels/18/bough.png",
      width: 45,
      height: 54,
      bodyType: NONE,
      info: "bough",
    },
    {
      name: "woodpecker",
      image: "levels/18/woodpecker1.png",
      width: 68,
      height: 110,
      frames: 23,
      rows: 8,
      columns: 3,
      bodyType: NONE,
      info: "woodpecker_tiles",
    },
    {
      name: "bubble",
      image: "levels/19/bubble.png",
      width: 198,
      height: 14,
      frames: 54,
      bodyType: NONE,
      info: "bubble",
    },
    {
      name: "monster",
      image: "levels/19/monster.png",
      width: 84,
      height: 68,
      frames: 11,
      bodyType: NONE,
      info: "monster",
    },
    {
      name: "swamp",
      image: "levels/19/swamp.png",
      width: 338,
      height: 68,
      frames: 14,
      bodyType: NONE,
      info: "swamp",
    },
    {
      name: "earth1_lvl19",
      image: "levels/19/earth1_lvl19.png",
      width: 480,
      height: 115,
      bodyType: NONE,
      info: "earth1_lvl19",
    },
    {
      name: "earth2_lvl19",
      image: "levels/19/earth2_lvl19.png",
      width: 92,
      height: 37,
      bodyType: NONE,
      info: "earth2_lvl19",
    },
    {
      name: "eyes",
      image: "levels/19/eyes.png",
      width: 146,
      height: 15,
      bodyType: NONE,
      info: "eyes",
    },
    {
      name: "moving_fence_lvl19",
      image: "levels/19/moving_fence_lvl19.png",
      width: 22,
      height: 35,
      bodyType: POLY,
      points: [
        [
          [-9, -15],
          [-1, -16],
          [9, 5],
          [-7, 16],
        ],
      ],
      fixed: !0,
      info: "moving_fence_lvl19",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "bridge_lvl19",
      image: "levels/19/bridge_lvl19.png",
      width: 57,
      height: 15,
      bodyHeight: 13,
      bodyType: BOX,
      fixed: !0,
      info: "bridge_lvl19",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "barell",
      image: "levels/19/barell.png",
      width: 37,
      height: 36,
      bodyWidth: 36,
      bodyType: CIRCLE,
      fixed: !1,
      info: "barell",
      density: 8,
      restitution: 0.1,
      friction: 0.4,
    },
    {
      name: "log_lvl19",
      image: "levels/19/log_lvl19.png",
      width: 196,
      height: 78,
      bodyType: POLY,
      points: [
        [
          [-97, -27],
          [-93, -36],
          [78, 15],
          [73, 29],
        ],
        [
          [78, 15],
          [98, 28],
          [91, 40],
          [71, 29],
        ],
      ],
      fixed: !1,
      info: "log_lvl19",
      density: 2,
      restitution: 0.01,
      friction: 0.5,
    },
    {
      name: "lift_lvl19",
      image: "levels/19/lift_lvl19.png",
      width: 125,
      height: 208,
      bodyType: POLY,
      points: [
        [
          [-62, 89],
          [62, 89],
          [62, 104],
          [-62, 104],
        ],
        [
          [-62, 69],
          [-50, 69],
          [-50, 89],
          [-62, 89],
        ],
        [
          [50, 69],
          [62, 69],
          [62, 89],
          [50, 89],
        ],
      ],
      fixed: !1,
      info: "lift_lvl19",
      density: 5.4,
      restitution: 0.01,
      friction: 0.5,
    },
    {
      name: "tube1_lvl19",
      image: "levels/19/tube1_lvl19.png",
      width: 93,
      height: 93,
      bodyType: POLY,
      points: [
        [
          [-23, -35],
          [23, -35],
          [23, -28],
          [-23, -28],
        ],
        [
          [-46, 31],
          [40, 31],
          [40, 46],
          [-46, 46],
        ],
        [
          [-24, 17],
          [46, 17],
          [46, 31],
          [-24, 31],
        ],
      ],
      fixed: !1,
      info: "destination",
      density: 5,
      restitution: 0.2,
      friction: 0.5,
    },
    {
      name: "tube2_lvl19",
      image: "levels/19/tube2_lvl19.png",
      width: 57,
      height: 251,
      bodyType: NONE,
      info: "tube2_lvl19",
    },
    {
      name: "earth3_lvl19",
      image: "levels/19/earth3_lvl19.png",
      width: 55,
      height: 29,
      bodyType: NONE,
      info: "earth3_lvl19",
    },
    {
      name: "earth4_lvl19",
      image: "levels/19/earth4_lvl19.png",
      width: 56,
      height: 30,
      bodyType: NONE,
      info: "earth4_lvl19",
    },
    {
      name: "conveyor",
      image: "levels/20/conveyormovie.png",
      width: 174,
      height: 22,
      bodyWidth: 160,
      bodyHeight: 18,
      frames: 13,
      bodyType: BOX,
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
      info: "conveyor",
    },
    {
      name: "present",
      image: "levels/20/present.png",
      width: 31,
      height: 39,
      bodyHeight: 31,
      bodyPosCorrect: { x: 0, y: 4 },
      fixed: !1,
      bodyType: BOX,
      density: 1,
      restitution: 0.1,
      friction: 0.5,
      info: "present",
    },
    {
      name: "grandpa",
      image: "levels/20/grandpa.png",
      width: 54,
      height: 50,
      frames: 20,
      bodyType: NONE,
      info: "grandpa",
    },
    {
      name: "spring_lvl20",
      image: "levels/20/spring_lvl20.png",
      width: 84,
      height: 56,
      bodyWidth: 58,
      frames: 7,
      bodyPosCorrect: { x: -13, y: 0 },
      bodyType: BOX,
      fixed: !0,
      info: "spring_lvl20",
      density: platform_density,
      restitution: platform_restitution,
      friction: platform_friction,
    },
    {
      name: "catcher_lvl20",
      image: "levels/20/catcher_lvl20.png",
      width: 21,
      height: 130,
      bodyType: NONE,
      info: "catcher_lvl20",
    },
    {
      name: "earth_lvl20",
      image: "levels/20/earth_lvl20.png",
      width: 71,
      height: 67,
      bodyType: NONE,
      info: "earth_lvl20",
    },
    {
      name: "earth2_lvl20",
      image: "levels/20/earth2_lvl20.png",
      width: 25,
      height: 124,
      bodyType: NONE,
      info: "earth2_lvl20",
    },
    {
      name: "Bob",
      image: "Bob.png",
      width: 48,
      height: 39,
      bodyWidth: 35,
      bodyHeight: 39,
      frames: 1,
      bodyType: CIRCLE,
      bodyPosCorrect: { x: 0, y: -1 },
      fixed: !1,
      info: "bob",
      density: BOB_density,
      restitution: BOB_restitution,
      friction: BOB_friction,
    },
  ],
  levelsScripts = [
    {
      init: function () {
        var t = levelsScripts[0];
        getObjectByInfo("tip1").setStatic(!0),
          getObjectByInfo("tip2").setStatic(!0);
        var e = getObjectByInfo("button_red");
        e.onclick = t.switchFan;
        var i = getObjectByInfo("fan_tiles");
        t.fan = i;
        var n = getObjectByInfo("lever"),
          o = getObjectByInfo("trap");
        (t.trap = o),
          trapHandler.call(n, o),
          addStateBobFly(),
          addStateBobInTrap();
      },
      switchFan: function (t) {
        var e = levelsScripts[0],
          i = t.target;
        isSoundOn && mixer.play("button"),
          isSoundOn && mixer.play("fan_on"),
          (i.onclick = null),
          i.gotoAndStop(0),
          i.setStatic(!0),
          i.hint.removeHint(),
          e.fan.play();
      },
      ifBobHitFan: function () {
        var t = field.bob,
          e = levelsScripts[0].fan;
        if (e.animated && stage.hitTest(e, t) && e.x + e.width / 2 > t.x) {
          var i = 7e6 * Math.sin(e.rotation),
            n = 7e6 * -Math.cos(e.rotation);
          t.box2dBody.ApplyForce(new b2Vec2(i, n), new b2Vec2(t.x, t.y)),
            "fly" != t.state &&
              ((t.selectedState = t.state),
              (t.blockClick = !0),
              t.changeState("fly"),
              t.fly.gotoAndPlay(0));
        } else
          "fly" == t.state && t.fly.currentFrame < 15 && (t.fly.stopFly = !0);
      },
      ifBobHitTrap: function () {
        var t = levelsScripts[0].trap;
        stage.hitTest(t, field.bob) &&
          field.bob.x > t.x &&
          t.hitBobAction &&
          t.hitBobAction();
      },
      pretick: function () {
        var t = levelsScripts[0];
        t.ifBobHitFan(), t.ifBobHitTrap();
      },
    },
    {
      init: function () {
        var t = levelsScripts[1],
          e = field.bob;
        t.BobIsCooked = !1;
        var i = new TilesSprite(bitmaps.cooked, 50, 56, 21, 8, 3);
        i.setPosition(e.x, e.y),
          (i.animDelay = 2),
          (i.visible = !1),
          i.gotoAndStop(0),
          (i.onenterframe = function (t) {
            20 == t.target.currentFrameX && (t.target.destroy = !0);
          }),
          (e.cooked = i),
          e.states.push(i),
          stage.addChild(i);
        var n = getObjectByInfo("bollMc");
        stage.setInterval(function () {
          n.box2dBody.m_linearVelocity.x = -25;
        }, 1),
          (t.ball = n);
        var o = getObjectByInfo("btn2");
        t.button = o;
        var a = getObjectByInfo("ButtonSystem");
        t.mech = a;
        var r = getObjectByInfo("Fire");
        r.gotoAndPlay(0), (t.fire = r);
        var s = getObjectByInfo("bridge_lvl2");
        s.box2dBody.GoToSleep(), (t.bridge = s);
        var l = getObjectByInfo("Lift");
        (l.moveLift = moveLift), l.setStatic(!0), (t.lift = l);
        var c = new Sprite(bitmaps.Lift_Mask, 67, 41);
        c.setPosition(l.x + 1, l.y + 95),
          c.setStatic(!0),
          stage.addChild(c),
          (l.cover = c);
        var h = getObjectByInfo("Enemy1_tiles");
        h.play(), t.animateEnemy1.call(h);
        var m = getObjectByInfo("Enemy2_tiles");
        m.play(), t.animateEnemy2.call(m);
        var p = getObjectByInfo("button_red");
        p.onclick = t.moveLift;
        var u = getObjectByInfo("Lvl2_Hint1");
        u.setStatic(!0),
          (t.hint1 = u),
          t.createHint(),
          deStaticCover("Walkthrough"),
          deStaticCover("Lvl.png");
      },
      createHint: function () {
        var t = field.bob,
          e = levelsScripts[1].button,
          i = stage.setInterval(function () {
            if ((0 !== e.currentFrame && stage.clearInterval(i), t.x > 125)) {
              var n = createObject(
                  { type: "Lvl2_Hint2", x: t.x, y: t.y - 75, rotation: 0 },
                  findObject("Lvl2_Hint2")
                ),
                o = t.y - 40,
                a = createObject(
                  { type: "arrow_hint", x: t.x, y: o, rotation: 0 },
                  findObject("arrow_hint")
                );
              (a.onenterframe = function (e) {
                e.target.x = t.x;
              }),
                (n.onenterframe = function (e) {
                  var i = e.target;
                  (i.x = t.x),
                    (t.x > 200 || t.blockClick) &&
                      (i.fadeTo(0, fps / 2, Easing.linear.easeIn, function () {
                        i.destroy = !0;
                      }),
                      a.fadeTo(0, fps / 2, Easing.linear.easeIn, function () {
                        a.destroy = !0;
                      }));
                });
              var r = [
                { tweens: [{ prop: "y", to: o - 10 }], duration: fps / 2 },
                {
                  tweens: [{ prop: "y", to: o }],
                  duration: fps / 2,
                  onfinish: function () {
                    Animation.play(a, r);
                  },
                },
              ];
              Animation.play(a, r), stage.clearInterval(i);
            }
          }, 1);
      },
      createHint2: function () {
        var t = field.bob,
          e = levelsScripts[1].hint1;
        e.setStatic(!1),
          stage
            .createTween(
              e,
              "y",
              e.y,
              -10,
              fps / 2,
              Easing.linear.easeIn,
              function () {
                e.destroy = !0;
              }
            )
            .play(),
          stage.setTimeout(function () {
            if ("hide" === t.state) {
              var e = createObject(
                  { type: "Lvl2_Hint3", x: t.x - 5, y: t.y - 85, rotation: 0 },
                  findObject("Lvl2_Hint3")
                ),
                i = t.y - 40,
                n = createObject(
                  { type: "arrow_hint", x: t.x - 5, y: i, rotation: 0 },
                  findObject("arrow_hint")
                );
              (n.onenterframe = function (e) {
                e.target.x = t.x - 5;
              }),
                (e.onenterframe = function (e) {
                  var i = e.target;
                  (i.x = t.x - 5),
                    t.blockClick &&
                      (i.fadeTo(0, fps / 2, Easing.linear.easeIn, function () {
                        i.destroy = !0;
                      }),
                      n.fadeTo(0, fps / 2, Easing.linear.easeIn, function () {
                        n.destroy = !0;
                      }));
                });
              var o = [
                { tweens: [{ prop: "y", to: i - 10 }], duration: fps / 2 },
                {
                  tweens: [{ prop: "y", to: i }],
                  duration: fps / 2,
                  onfinish: function () {
                    Animation.play(n, o);
                  },
                },
              ];
              Animation.play(n, o);
            }
          }, fps / 2);
      },
      checkButtonPressed: function () {
        var t = levelsScripts[1],
          e = t.button;
        0 === e.currentFrame &&
          e.x + 25 > t.ball.x &&
          (t.createHint2(),
          isSoundOn && mixer.play("button"),
          (t.button["static"] = !1),
          (t.mech["static"] = !1),
          buildBackground(),
          t.button.gotoAndPlay(0),
          t.mech.gotoAndPlay(0),
          (e.onenterframe = function (t) {
            2 == t.target.currentFrame && t.target.stop();
          }),
          (t.mech.onenterframe = function (t) {
            5 == t.target.currentFrame && t.target.stop();
          }),
          t.bridge.box2dBody.WakeUp(),
          stage.setTimeout(function () {
            (t.mech["static"] =
              t.button["static"] =
              t.bridge["static"] =
              t.ball["static"] =
                !0),
              buildBackground();
          }, fps));
      },
      checkBobOnFire: function () {
        var t = levelsScripts[1],
          e = t.enemy1,
          i = t.enemy2;
        if (!t.BobIsCooked && stage.hitTest(t.fire, field.bob)) {
          field.bob.forceSleep(),
            (field.bob.speed = 0),
            isSoundOn && mixer.play("caterpillar_happy"),
            stage.setTimeout(function () {
              isSoundOn && mixer.play("lvl2_boiler"),
                isSoundOn && mixer.play("punch"),
                stage.setTimeout(function () {
                  isSoundOn && mixer.play("punch"),
                    isSoundOn && mixer.play("bobOnFire");
                }, Math.floor(fps / 3));
            }, Math.floor(fps / 6));
          var n = field.bob.box2dBody.GetCenterPosition();
          (n.x = t.fire.x),
            (n.y = t.fire.y - 50),
            field.bob.box2dBody.SetCenterPosition(n, 0),
            field.bob.box2dBody.Freeze(),
            field.bob.changeState("cooked"),
            field.bob.cooked.gotoAndPlay(0),
            (t.BobIsCooked = !0),
            stage.clearInterval(t.int1),
            stage.clearInterval(t.int2),
            (e.destroy = !0),
            (i.destroy = !0);
          var o = new TilesSprite(bitmaps.Glad1, 58, 68, 14, 7, 2);
          o.setPosition(e.x, e.y),
            (e = o),
            (e.animDelay = 1),
            e.gotoAndPlay(0),
            (e.onenterframe = function (t) {
              13 == t.target.currentFrameX && t.target.gotoAndStop(13);
            }),
            stage.addChild(e),
            (o = new TilesSprite(bitmaps.Glad2, 71, 86, 13, 6, 3)),
            o.setPosition(i.x, i.y),
            (i = o),
            (i.animDelay = 1),
            i.gotoAndPlay(0),
            (i.onenterframe = function (t) {
              12 == t.target.currentFrameX && t.target.gotoAndStop(12);
            }),
            stage.addChild(i),
            stage.setTimeout(function () {
              showGameOverScreen();
            }, Math.floor(1.7 * fps));
        }
      },
      animateEnemy1: function () {
        var t = levelsScripts[1],
          e = this;
        (t.enemy1 = e),
          (t.int1 = stage.setInterval(function () {
            if (field.bob.x > getStageCenter() + 40) {
              e.destroy = !0;
              var i = new TilesSprite(bitmaps.Sad1, 53, 66, 22, 6, 4);
              i.setPosition(e.x, e.y),
                (e = i),
                (e.animDelay = 2),
                e.gotoAndPlay(0),
                (e.onenterframe = function (t) {
                  21 == t.target.currentFrameX && t.target.gotoAndPlay(12);
                }),
                stage.addChild(e),
                stage.clearInterval(t.int1);
            }
          }, 1));
      },
      animateEnemy2: function () {
        var t = levelsScripts[1],
          e = this;
        (t.enemy2 = e),
          (t.int2 = stage.setInterval(function () {
            if (field.bob.x > getStageCenter() + 40) {
              isSoundOn && mixer.play("caterpillar_sad"), (e.destroy = !0);
              var i = new TilesSprite(bitmaps.Sad2, 72, 86, 28, 5, 6);
              i.setPosition(e.x, e.y),
                (e = i),
                (e.animDelay = 2),
                e.gotoAndPlay(0),
                (e.onenterframe = function (t) {
                  27 == t.target.currentFrameX && t.target.gotoAndPlay(9);
                }),
                stage.addChild(e),
                stage.clearInterval(t.int2);
            }
          }, 1));
      },
      moveLift: function () {
        var t = levelsScripts[1].lift;
        isSoundOn && mixer.play("button"),
          "down" == t.direction
            ? (t.moveLift("up"), (t.direction = "up"))
            : (t.moveLift("down"), (t.direction = "down"));
      },
      pretick: function () {
        var t = levelsScripts[1];
        t.checkButtonPressed(), t.checkBobOnFire();
      },
    },
    {
      init: function () {
        var t = levelsScripts[2];
        (t.terminatorAppear = !1),
          (t.btn = getObjectByInfo("btn")),
          t.btn.setStatic(!0);
        var e = addBobState("look_at_terminator", 62, 48, 20);
        (e.state = 0), (e.onenterframe = t.bobChangeLookState);
        var i = getObjectByInfo("terminator_tiles");
        i.gotoAndStop(17),
          (i.scaleX = -1),
          (i.animDelay = 2),
          i.box2dBody.GoToSleep(),
          (i.onbox2dsync = function (t) {
            var e = new Vector(-t.target.syncX, -t.target.syncY);
            (t.target.x += e.x), (t.target.y += e.y), (t.target.rotation = 0);
          }),
          (t.terminator = i);
        var n = getObjectByInfo("exit"),
          o = getObjectByInfo("fence");
        o.setZIndex(1),
          (o.animDelay = 2),
          (o.onenterframe = function (t) {
            var e = t.target;
            7 == e.currentFrame &&
              (e.stop(),
              stage.setTimeout(function () {
                e.setStatic(!0), n.setStatic(!0);
              }, 1));
          }),
          (t.fence = o);
        var a = getObjectByCustomInfo("bridge1"),
          r = getObjectByCustomInfo("bridge2");
        (a.restrict = [a.x - 33, a.x - 1]),
          (r.restrict = [r.x + 1, r.x + 33]),
          a.setStatic(!0),
          r.setStatic(!0),
          (t.bridge1 = a),
          (t.bridge2 = r),
          (t.earth1 = getObjectByInfo("earth1_lvl3")),
          (t.earth2 = getObjectByInfo("earth2_lvl3")),
          t.earth1.setStatic(!0);
        var s = getObjectByInfo("btn_lvl3_green");
        (s.onclick = t.greenButtonAction), s.setStatic(!0);
        for (var l = getObjectByInfo("btn_lvl3_red"), c = 0; c < l.length; c++)
          (l[c].onclick = t.redButtonClick), l[c].setStatic(!0);
        t.redButtons = l;
        var h = getObjectByInfo("numbers_lvl3");
        h.setStatic(!0);
        var m = getObjectByInfo("doors_lvl3");
        m.setStatic(!0),
          (m.onenterframe = function (t) {
            7 == t.target.currentFrame &&
              (t.target.stop(), t.target.setStatic(!0));
          }),
          (t.doors = m),
          (t.lava = getObjectByInfo("lava_lvl3")),
          t.lava.setStatic(!0),
          deStaticCover("lvlMapIngame"),
          deStaticCover("restartIngame"),
          deStaticCover("score");
      },
      createHint: function () {
        createObject(
          { type: "Lvl3_Hint1", x: 185, y: 85, rotation: 0 },
          findObject("Lvl3_Hint1")
        ).setStatic(!0);
        var t = 65,
          e = 105,
          i = createObject(
            { type: "arrow_hint5", x: e, y: t, rotation: 0.8 },
            findObject("arrow_hint5")
          ),
          n = fps / 2,
          o = [
            {
              tweens: [
                { prop: "y", to: t - 10 },
                { prop: "x", to: e - 5 },
              ],
              duration: n,
            },
            {
              tweens: [
                { prop: "y", to: t },
                { prop: "x", to: e },
              ],
              duration: n,
              onfinish: function () {
                Animation.play(i, o);
              },
            },
          ];
        Animation.play(i, o);
      },
      redButtonClick: function (t) {
        7 === levelsScripts[2].doors.currentFrame &&
          (isSoundOn && mixer.play("button"),
          t.target.setStatic(!1),
          t.target.gotoAndStop(1),
          t.target.setStatic(!0),
          (t.target.onclick = null));
      },
      bobChangeLookState: function (t) {
        var e = t.target,
          i = field.bob;
        switch (e.state) {
          case 0:
            9 == e.currentFrame && ((e.state = 1), (i.speed = -SPEED_WALK));
            break;
          case 1:
            5 == e.currentFrame && e.play(),
              9 == e.currentFrame && e.animated && e.rewindAndStop(9, 5),
              (i.speed -= 2);
            break;
          case 2:
            15 == e.currentFrame && e.animated && e.gotoAndPlay(11);
            break;
          case 3:
            19 == e.currentFrame &&
              e.animated &&
              (e.stop(),
              i.changeState(1 == i.selectedSpeed ? "walk" : "run"),
              i.forceWakeUp(),
              (i.blockClick = !1));
            break;
          default:
            console.log("default state");
        }
      },
      greenButtonAction: function (t) {
        var e = levelsScripts[2];
        if (7 === e.doors.currentFrame) {
          isSoundOn && mixer.play("lvl3_dzin"),
            t.target.setStatic(!1),
            t.target.gotoAndStop(1),
            t.target.setStatic(!0);
          for (var i = 0; i < e.redButtons.length; i++) {
            var n = e.redButtons[i];
            n.setStatic(!1),
              n.gotoAndStop(1),
              n.setStatic(!0),
              (n.onclick = null);
          }
          isSoundOn && mixer.play("bridge2"),
            moveBridge(e.bridge1, "x", !1, 3, e.earth1),
            moveBridge(e.bridge2, "x", !0, 3),
            (t.target.onclick = null);
        }
      },
      checkAppiarTerminator: function () {
        var t = levelsScripts[2],
          e = field.bob;
        !t.terminatorAppear &&
          e.x > 215 &&
          (isSoundOn && mixer.play("lvl3_terminator_appear"),
          (t.terminator.onenterframe = function (t) {
            16 == t.target.currentFrameX && t.target.stop();
          }),
          t.terminator.play(),
          t.fence.play(),
          (t.terminatorAppear = !0),
          stage.setTimeout(function () {
            e.box2dBody.GoToSleep(),
              e.changeState("look_at_terminator"),
              e.look_at_terminator.gotoAndPlay(0),
              stage.setTimeout(function () {
                isSoundOn && mixer.play("bob_skeleton");
              }, 3 * e.look_at_terminator.animDelay),
              e.forceSleep(),
              e.box2dBody.WakeUp(),
              (e.blockClick = !0),
              stage.setTimeout(function () {
                var e = new Sprite(bitmaps.textOfTerminator, 64, 50, 5);
                (e.x = t.terminator.x - 60),
                  (e.y = t.terminator.y - 30),
                  (e.scaleX = 0.1),
                  (e.scaleY = 0.1),
                  stage.addChild(e),
                  (t.text = e),
                  stage
                    .createTween(
                      e,
                      "scaleX",
                      0.1,
                      1,
                      fps / 2,
                      Easing.linear.easeIn
                    )
                    .play(),
                  stage
                    .createTween(
                      e,
                      "scaleY",
                      0.1,
                      1,
                      fps / 2,
                      Easing.linear.easeIn
                    )
                    .play();
              }, Math.floor(fps));
          }, 9 * t.terminator.animDelay));
      },
      ifPressButton: function () {
        var t = field.bob,
          e = levelsScripts[2],
          i = e.terminator;
        if (0 == e.btn.currentFrame && stage.hitTest(t, e.btn)) {
          isSoundOn && mixer.play("button"),
            isSoundOn && mixer.play("lvl3_doors"),
            e.btn.setStatic(!1),
            e.btn.gotoAndStop(1),
            e.btn.setStatic(!0),
            (t.look_at_terminator.state = 2),
            t.look_at_terminator.gotoAndPlay(11),
            stage.setTimeout(function () {
              t.speed = 0;
            }, Math.floor(fps / 4)),
            (i.syncX = 6),
            (i.syncY = 0),
            (i.y -= 4),
            (i.animDelay = 1),
            e.changeTerminatorImage(bitmaps.terminator_move, 52, 42, 8, 8, 1),
            e.moveTerminator.call(i),
            stage
              .createTween(
                e.text,
                "scaleX",
                1,
                0.1,
                fps / 2,
                Easing.linear.easeIn
              )
              .play();
          var n = stage.createTween(
            e.text,
            "scaleY",
            1,
            0.1,
            fps / 2,
            Easing.linear.easeIn
          );
          n.play(),
            (n.onfinish = function () {
              e.text.destroy = !0;
            }),
            e.doors.setStatic(!1),
            e.doors.play();
        }
      },
      moveTerminator: function () {
        var t = this;
        t.box2dBody.WakeUp(),
          (t["int"] = stage.setInterval(function () {
            t.box2dBody.m_linearVelocity.x = -SPEED_WALK;
          }, 1));
      },
      ifBobHitTerminator: function () {
        var t = levelsScripts[2],
          e = field.bob,
          i = t.terminator;
        -1 != i.bitmap.src.indexOf("move") &&
          stage.hitTest(e, i) &&
          (t.changeTerminatorImage(bitmaps.terminator_attack, 80, 44, 6, 6, 1),
          (i.onenterframe = function (n) {
            var o = n.target;
            5 == o.currentFrameX &&
              -1 != o.bitmap.src.indexOf("attack") &&
              ((o.scaleX = 1),
              (o.animDelay = 2),
              (i.syncX = 34),
              (i.syncY = 12),
              t.changeTerminatorImage(
                bitmaps.terminator_fight,
                112,
                91,
                42,
                11,
                4
              ),
              o.box2dBody.GoToSleep(),
              (e[e.state].opacity = 0),
              world.DestroyBody(e.box2dBody),
              stage.setTimeout(function () {
                isSoundOn && mixer.play("terminator_fight");
              }, Math.floor(fps / 5))),
              41 == o.currentFrameX && (showGameOverScreen(), o.stop());
          }));
      },
      ifTerminatorFall: function () {
        var t = levelsScripts[2],
          e = levelsScripts[2].terminator,
          i = field.bob;
        e.die ||
          e.y < 208 ||
          ((e.die = !0),
          world.DestroyBody(e.box2dBody),
          t.lava.setStatic(!1),
          isSoundOn && mixer.play("lvl2_boiler"),
          stage.setTimeout(function () {
            (e.y += 18),
              (e.x += 3),
              (e.scaleX = -0.9),
              (e.scaleY = 0.9),
              stage.clearInterval(e["int"]),
              t.changeTerminatorImage(bitmaps.terminator_die, 62, 90, 16, 8, 2),
              (e.onenterframe = function (e) {
                14 == e.target.currentFrameX &&
                  ((e.target.destroy = !0),
                  (i.look_at_terminator.state = 3),
                  i.look_at_terminator.gotoAndPlay(16),
                  isSoundOn && mixer.play("bridge1"),
                  moveBridge(t.bridge1, "x", !0, 3, t.earth1),
                  moveBridge(t.bridge2, "x", !1, 3),
                  stage.setTimeout(t.createHint, fps));
              });
          }, 1));
      },
      changeTerminatorImage: function (t, e, i, n, o, a) {
        var r = levelsScripts[2].terminator;
        (r.bitmap = t),
          (r.width = e),
          (r.height = i),
          (r.framesCount = n),
          (r.totalFrames = o),
          (r.totalLayers = a),
          spritesSync({ target: r }),
          r.gotoAndPlay(0);
      },
      pretick: function () {
        var t = levelsScripts[2];
        t.checkAppiarTerminator(),
          t.ifPressButton(),
          t.ifBobHitTerminator(),
          t.ifTerminatorFall();
      },
    },
    {
      init: function () {
        var t = levelsScripts[3],
          e = getObjectByInfo("lever");
        (e.onenterframe = leverOnenterframe), (e.onclick = t.leverAction);
        var i = getObjectByInfo("antiant_anim");
        (i.animDelay = 2), i.play(), i.setZIndex(12), (t.antiant = i);
        var n = getObjectByInfo("hose");
        n.setStatic(!0),
          (n.onenterframe = function (t) {
            8 == t.target.currentFrame &&
              (t.target.gotoAndStop(0), t.target.setStatic(!0));
          }),
          (t.hose = n);
        for (var o = getObjectByInfo("btn3"), a = 0; a < o.length; a++) {
          var r = o[a];
          2 !== r.custom ? addHint.call(r) : r.gotoAndStop(1),
            (r.onclick = t.btn3Action);
        }
        (t.btns = o),
          (t.btns_right = getObjectByInfo("btn")),
          (t.bridge = getObjectByInfo("bridge_lvl4")),
          t.bridge.setStatic(!0),
          (t.log = getObjectByInfo("log_lvl4")),
          t.log.setStatic(!0);
        var s = getObjectByInfo("earth_fixed");
        s[0].setStatic(!0), s[1].setStatic(!0);
        var l = getObjectByCustomInfo("earth1"),
          c = getObjectByCustomInfo("earth2"),
          h = getObjectByCustomInfo("earth3");
        (l.restrict = [l.y - 33, l.y]),
          (c.restrict = [c.y, c.y + 33]),
          (h.restrict = [h.y - 33, h.y]),
          l.setStatic(!0),
          c.setStatic(!0),
          h.setStatic(!0),
          (t.earth1 = l),
          (t.earth2 = c),
          (t.earth3 = h),
          (t.earthNum = 1),
          t.createAnt(),
          deStaticCover("lvlMapIngame"),
          deStaticCover("restartIngame"),
          deStaticCover("score");
      },
      btn3Action: function (t) {
        var e = t.target,
          i = levelsScripts[3],
          n = i.btns;
        if (1 != e.currentFrame) {
          for (var o = 0; o < n.length; o++) {
            var a = n[o];
            a.gotoAndStop(0), (!a.hint || a.hint.destroy) && addHint.call(a);
          }
          isSoundOn && mixer.play("button3"),
            e.gotoAndStop(1),
            e.hint.removeHint(),
            i.changeStateOfBridge(e.custom);
        }
      },
      changeStateOfBridge: function (t) {
        var e,
          i,
          n = levelsScripts[3],
          o = n.bridge,
          a = o.box2dBody,
          r = {},
          s = [];
        switch ((n.log.setStatic(!1), o.setStatic(!1), t)) {
          case 1:
            i = { y: 93, rotation: -0.3665191429188092 };
            break;
          case 2:
            i = { y: 117, rotation: 0 };
            break;
          case 3:
            i = { y: 141, rotation: 0.3665191429188092 };
            break;
          default:
            console.log("default state");
        }
        e = { x: a.GetCenterPosition().x, y: a.GetCenterPosition().y };
        var l = 10,
          c = (i.rotation - a.m_rotation) / l;
        if (0 > c && !n.antiant.animated) {
          var h = a.GetContactList();
          if (h) {
            for (h; h; h = h.next)
              if (
                h.other.sprite &&
                "ant" == h.other.sprite.info &&
                h.other.sprite.x < o.x + 60
              ) {
                var m = h.other,
                  p = getDistance({ x: 244, y: 109 }, m.GetCenterPosition());
                (m.antDist = p * Math.tan(c)), s.push(m);
              }
            h = a.GetContactList();
          }
        }
        e.y = 117;
        var u = stage.setInterval(function () {
          var t = a.m_rotation + c,
            l = new Vector(-69, 0);
          l.rotate(-t), (r.x = e.x), (r.y = e.y - l.y);
          for (var h = 0; h < s.length; h++)
            if (s[h].antDist) {
              var m = s[h].GetCenterPosition();
              s[h].SetOriginPosition(new b2Vec2(m.x, m.y + s[h].antDist), 0);
            }
          a.SetOriginPosition(r, t),
            ((c > 0 && t > i.rotation) || (0 > c && t < i.rotation)) &&
              (stage.clearInterval(u),
              a.SetOriginPosition(new b2Vec2(313, i.y), i.rotation),
              stage.setTimeout(function () {
                o.setStatic(!0), n.log.setStatic(!0);
              }, 1));
        }, 1);
      },
      createAnt: function () {
        var t = levelsScripts[3],
          e = createObject(
            { type: "ant", x: -15, y: 105, rotation: 0 },
            findObject("ant")
          );
        (e.onenterframe = function (e) {
          var i = e.target;
          if (
            ((i.box2dBody.m_linearVelocity.x = 1.5 * SPEED_WALK),
            i.x > t.antiant.x && t.antiant.animated)
          ) {
            world.DestroyBody(i.box2dBody), (i.onenterframe = null);
            var n = stage.createTween(
              i,
              "y",
              i.y,
              i.y - 30,
              Math.floor(fps / 5),
              Easing.linear.easeIn
            );
            n.play(),
              isSoundOn && mixer.play("lvl4_antiant"),
              (n.onfinish = function () {
                (i.destroy = !0), t.hose.setStatic(!1), t.hose.gotoAndPlay(0);
              });
          }
          i.x > 500 && deleteObject(i);
        }),
          (e.onbox2dsync = t.antSync),
          stage.setTimeout(t.createAnt, 1.5 * fps);
      },
      antSync: function (t) {
        (t.target.x += -t.target.syncX),
          (t.target.y += -t.target.syncY),
          (t.target.rotation = 0);
      },
      leverAction: function (t) {
        var e = t.target,
          i = levelsScripts[3];
        0 === e.currentFrame &&
          (isSoundOn && (mixer.play("lever"), mixer.play("fan_off")),
          e.setStatic(!1),
          e.play(),
          i.antiant.gotoAndStop(14),
          i.antiant.setStatic(!0));
      },
      checkHitAntWithBtn: function () {
        var t = levelsScripts[3],
          e = [];
        if (!(t.earthNum > 3)) {
          for (var i = 0; i < stage.objects.length; i++)
            "ant" == stage.objects[i].info && e.push(stage.objects[i]);
          for (var i = 0; i < t.btns_right.length; i++) {
            var n = t.btns_right[i];
            if (1 != n.currentFrame)
              for (var o = 0; o < e.length; o++)
                e[o].x > 410 &&
                  stage.hitTest(n, e[o]) &&
                  (isSoundOn &&
                    (mixer.play("button2"), mixer.play("lvl4_bridges")),
                  n.gotoAndStop(1),
                  moveBridge(
                    t["earth" + t.earthNum],
                    "y",
                    2 == t.earthNum ? !0 : !1
                  ),
                  t.earthNum++,
                  (function (t) {
                    stage.setTimeout(function () {
                      t.setStatic(!0);
                    }, 1);
                  })(n));
          }
        }
      },
      pretick: function () {
        var t = levelsScripts[3];
        t.checkHitAntWithBtn();
      },
    },
    {
      init: function () {
        var t = levelsScripts[4],
          e = getObjectByInfo("fireball");
        e.setZIndex(20), (t.fireball = e);
        var i = new Sprite(bitmaps.fire_lvl5, 37, 52, 10);
        (i.x = 50),
          (i.y = 140),
          (i.scaleX = 1.42),
          (i.scaleY = 1.42),
          (i.onenterframe = function (t) {
            var i = new Vector(1, -12);
            i.rotate(-t.target.rotation),
              (t.target.x = e.x + i.x),
              (t.target.y = e.y + i.y);
          }),
          stage.addChild(i),
          (t.fire = i),
          (t.cancelSpeed = getObjectByCustomInfo("cancelSpeed"));
        var n = getObjectByInfo("lever");
        (n.onenterframe = leverOnenterframe), (n.onclick = t.leverAction);
        var o = getObjectByInfo("btn2");
        (o.onenterframe = function (t) {
          2 == t.target.currentFrame &&
            t.target.animated &&
            (t.target.stop(), t.target.setStatic(!0));
        }),
          (t.btn = o),
          (fence = getObjectByInfo("moving_fence")),
          (fence.animDelay = 2),
          (fence.onenterframe = function (e) {
            5 == e.target.currentFrame &&
              ((e.target.destroy = !0),
              stage.setTimeout(function () {
                t.earth2.setStatic(!0);
              }, 1));
          }),
          (t.fence = fence),
          (bridge = getObjectByInfo("bridge_lvl5")),
          (bridge.restrict = [bridge.x, bridge.x + 50]),
          bridge.setStatic(!0),
          (t.bridge = bridge),
          (t.earth1 = getObjectByInfo("earth1_lvl5")),
          (t.earth2 = getObjectByInfo("earth2_lvl5")),
          t.earth1.setStatic(!0),
          getObjectByInfo("Lvl5_Hint1").setStatic(!0),
          t.moveArrow(getObjectByInfo("arrow_hint5")),
          deStaticCover("PanelSpeed"),
          deStaticCover("SpeedBob");
      },
      moveArrow: function (t) {
        var e = t.y,
          i = t.x,
          n = fps / 2,
          o = [
            {
              tweens: [
                { prop: "y", to: e - 4 },
                { prop: "x", to: i - 10 },
              ],
              duration: n,
            },
            {
              tweens: [
                { prop: "y", to: e },
                { prop: "x", to: i },
              ],
              duration: n,
              onfinish: function () {
                Animation.play(t, o);
              },
            },
          ];
        Animation.play(t, o);
      },
      leverAction: function (t) {
        var e = t.target,
          i = levelsScripts[4].bridge;
        0 === e.currentFrame &&
          (e.setStatic(!1),
          e.cover.setStatic(!1),
          e.play(),
          isSoundOn && (mixer.play("lever"), mixer.play("bridge2")),
          moveBridge(i, "x", !0, 5, levelsScripts[4].earth1));
      },
      ifPressButton: function () {
        var t = field.bob,
          e = levelsScripts[4],
          i = e.btn;
        !i.pressed &&
          stage.hitTest(t, i) &&
          ((i.pressed = !0),
          stage.setTimeout(function () {
            isSoundOn && mixer.play("button2"),
              i.play(),
              world.DestroyBody(e.fence.box2dBody),
              e.fence.play();
            var n = e.fire;
            stage
              .createTween(
                n,
                "rotation",
                0,
                -0.5,
                fps / 2,
                Easing.linear.easeIn
              )
              .play(),
              stage.setTimeout(function () {
                isSoundOn && mixer.play("lvl5_fireball", !0, !0, 1),
                  (loopSound = "lvl5_fireball");
                var i = stage.setInterval(function () {
                  (e.fireball.box2dBody.m_linearVelocity.x = SPEED_RUN),
                    (field.cancelSpeed = stage.hitTest(t, e.cancelSpeed)
                      ? !0
                      : !1),
                    stage.hitTest(e.fireball, e.cancelSpeed) &&
                      (stage
                        .createTween(
                          n,
                          "rotation",
                          -0.5,
                          0,
                          fps / 2,
                          Easing.linear.easeIn
                        )
                        .play(),
                      (loopSound = !1),
                      mixer.stop(1),
                      stage.clearInterval(i));
                }, 1);
              }, e.fence.animDelay);
          }, Math.floor(fps / 9)));
      },
      ifBobFalls: function () {
        field.bob.y > 260 && bobFalls();
      },
      ifBobHitFireball: function () {
        var t = levelsScripts[4],
          e = t.fireball.box2dBody.GetContactList();
        for (e; e; e = e.next)
          e.other.sprite &&
            -1 !== e.other.sprite.bitmap.src.indexOf("Bob") &&
            bobBurns();
      },
      pretick: function () {
        var t = levelsScripts[4];
        t.ifPressButton(), t.ifBobFalls(), t.ifBobHitFireball();
      },
    },
    {
      init: function () {
        var t = levelsScripts[5],
          e = getObjectByInfo("caterpillar");
        (e.scaleX = -1),
          (e.box2dBody.m_invI = 0),
          e.play(),
          (e.state = 1),
          e.setZIndex(16),
          (t.caterpillar = e);
        var i = getObjectByInfo("lever");
        (i.onenterframe = leverOnenterframe), (i.onclick = t.leverAction);
        var n = getObjectByInfo("lift_lvl6");
        n.setStatic(!0), (n.restrict = [n.y - 91, n.y]), (t.lift = n);
        var o = getObjectByInfo("spring_lvl6");
        (o.onenterframe = function (t) {
          6 == t.target.currentFrame && t.target.gotoAndStop(0);
        }),
          (t.spring = o);
        var a = getObjectByInfo("button_red");
        a.onclick = t.punch;
        var r = getObjectByInfo("btn2");
        (r.onenterframe = function (t) {
          (0 == t.target.currentFrame || 2 == t.target.currentFrame) &&
            t.target.stop();
        }),
          (r.scaleX = 0.85),
          (r.scaleY = 0.85),
          (t.btn = r),
          (t.indicator_left = getObjectByCustomInfo("indicator_left")),
          (t.indicator_right = getObjectByCustomInfo("indicator_right")),
          (t.earth = getObjectByInfo("earth_lvl6")),
          t.earth.setStatic(!0);
        var s = getObjectByInfo("bridge_lvl6");
        (s.restrict = [s.x - 40, s.x - 10]),
          s.setStatic(!0),
          (t.bridge = s),
          deStaticCover("score");
      },
      punch: function () {
        var t = levelsScripts[5],
          e = t.caterpillar,
          i = e.box2dBody;
        if (
          0 === t.spring.currentFrame &&
          (t.spring.play(),
          isSoundOn && mixer.play("spring"),
          stage.hitTest(t.spring, e))
        ) {
          isSoundOn && mixer.play("punch");
          var n = (getDistance(t.spring, e) - 35) / 7;
          stage.setTimeout(function () {
            if (
              (i.ApplyImpulse(new b2Vec2(13e5, 0), i.GetCenterPosition()),
              (e.impulse = !0),
              e.state < 4)
            ) {
              switch (
                ((e.bitmap = bitmaps["caterpillar_blow" + e.state]), e.state)
              ) {
                case 1:
                  (e.totalFrames = 9), (e.width = 64), (e.height = 38);
                  break;
                case 2:
                  (e.totalFrames = 8), (e.width = 65), (e.height = 36);
                  break;
                case 3:
                  (e.totalFrames = 9), (e.width = 68), (e.height = 36);
                  break;
                default:
                  console.log("default");
              }
              e.state++, e.gotoAndPlay(0);
            }
            var t = stage.setInterval(function () {
              var n = i.GetLinearVelocity().Length();
              20 > n && ((e.impulse = !1), stage.clearInterval(t));
            }, 1);
          }, Math.floor(n));
        }
      },
      leverAction: function (t) {
        var e = levelsScripts[5],
          i = t.target,
          n = e.lift,
          o = e.caterpillar;
        if (
          0 === i.currentFrame &&
          (isSoundOn && (mixer.play("lever"), mixer.play("bridge2")),
          i.setStatic(!1),
          i.cover.setStatic(!1),
          i.play(),
          moveBridge(n, "y", !1, 8),
          n.x + n.width / 2 > o.x - o.width / 2 &&
            n.x - n.width / 2 < o.x + o.width / 2 - 5)
        ) {
          var a = e.caterpillar.box2dBody.GetCenterPosition();
          e.caterpillar.box2dBody.WakeUp(),
            n.x + n.width / 2 > o.x - o.width / 2 + 15
              ? o.box2dBody.ApplyForce(new b2Vec2(0, -8e7), a)
              : o.box2dBody.ApplyForce(new b2Vec2(3e7, -7e7), a);
        }
      },
      moveCaterpillar: function () {
        var t = levelsScripts[5].caterpillar.box2dBody;
        t.GetContactList() &&
          !t.sprite.impulse &&
          (t.m_linearVelocity.x = -SPEED_WALK);
      },
      ifPressButton: function () {
        var t = levelsScripts[5],
          e = t.btn,
          i = t.caterpillar;
        stage.hitTest(e, i) && i.y < e.y && i.x - 28 < e.x
          ? 2 !== e.currentFrame &&
            (isSoundOn && (mixer.play("button"), mixer.play("bridge2")),
            e.gotoAndPlay(1),
            t.indicator_left.gotoAndStop(1),
            t.indicator_right.gotoAndStop(1),
            moveBridge(t.bridge, "x", !1, 10, t.earth))
          : 0 !== e.currentFrame &&
            (isSoundOn && (mixer.play("button2"), mixer.play("bridge1")),
            e.gotoAndPlay(4),
            t.indicator_left.gotoAndStop(0),
            t.indicator_right.gotoAndStop(0),
            moveBridge(t.bridge, "x", !0, 10, t.earth));
      },
      ifBobFalls: function () {
        field.bob.y > 260 && bobFalls();
      },
      ifCaterpillarEatsBob: function () {
        var t = levelsScripts[5],
          e = t.caterpillar,
          i = field.bob;
        !e.eat &&
          stage.hitTest(i, e) &&
          i.x + i.width < e.x &&
          i.y < e.y &&
          ((e.bitmap = bitmaps.caterpillar_eat2),
          (e.totalFrames = 13),
          (e.width = 108),
          (e.height = 58),
          (e.syncX = 25),
          (e.syncY = 20),
          (e.x -= 22),
          (e.y -= 13),
          world.DestroyBody(i.box2dBody),
          isSoundOn && mixer.play("caterpillar_eat"),
          stage.setTimeout(function () {
            (i[i.state].visible = !1), (i.blockClick = !0);
          }, 4 * e.animDelay),
          (e.onenterframe = function (t) {
            12 == t.target.currentFrame &&
              (e.stop(),
              (e.bitmap = bitmaps.caterpillar_move2),
              (e.totalFrames = 12),
              (e.width = 86),
              (e.height = 38),
              (e.animDelay = 2),
              (e.syncX = 35),
              (e.x -= 14),
              (e.syncY = 9),
              (e.y += 11),
              e.gotoAndPlay(6),
              (e.onenterframe = function (t) {
                10 == t.target.currentFrame && t.target.gotoAndPlay(6);
              }),
              stage.setTimeout(showGameOverScreen, fps));
          }),
          e.gotoAndPlay(0),
          (e.eat = !0));
      },
      pretick: function () {
        var t = levelsScripts[5];
        t.moveCaterpillar(),
          t.ifPressButton(),
          t.ifBobFalls(),
          t.ifCaterpillarEatsBob();
      },
    },
    {
      init: function () {
        var t = levelsScripts[6],
          e = getObjectByInfo("lever");
        (e.onenterframe = leverOnenterframe), (e.onclick = t.leverAction);
        var i = getObjectByInfo("bridge_lvl7");
        i.setStatic(!0), (i.restrict = [i.y, i.y + 55]), (t.bridge = i);
        var n = getObjectByInfo("earth_lvl7");
        n.setStatic(!0),
          (t.earth = n),
          (t.magnet = getObjectByInfo("magnet_tiles")),
          (t.magnet.onenterframe = function (t) {
            27 === t.target.currentFrameX && t.target.gotoAndPlay(2);
          }),
          (t.wire = getObjectByInfo("wire_lvl7")),
          (t.wire.onenterframe = function (t) {
            9 == t.target.currentFrame && t.target.gotoAndPlay(1);
          }),
          t.wire.gotoAndStop(0);
        var o = getObjectByInfo("stripes");
        o[0].play(),
          o[1].play(),
          (o[0].visible = !1),
          (o[1].visible = !1),
          (t.stripes = o);
        var a = getObjectByInfo("button_red");
        a.onclick = t.buttonMagnetAction;
        var r = createRope(23, { x: 225, y: 50 }, 1e4).ropes;
        (t.ball = t.createBall(r[r.length - 1])),
          deStaticCover("SpeedIndicatorMc"),
          deStaticCover("SpeedFastBtn"),
          deStaticCover("score");
      },
      createBall: function (t) {
        var e = createObject(
          { type: "ball_lvl7", x: t.x, y: t.y + 20, rotation: 0 },
          findObject("ball_lvl7")
        );
        return (
          box2DCreateRevoluteJoint(world, t.box2dBody, e.box2dBody, {
            x: t.x,
            y: t.y + 3,
          }),
          box2DCreateDistanceJoint(
            world,
            t.box2dBody,
            e.box2dBody,
            { x: t.x, y: t.y + 3 },
            { x: t.x, y: t.y + 3 }
          ),
          e
        );
      },
      buttonMagnetAction: function () {
        var t = levelsScripts[6],
          e = t.magnet,
          i = t.ball,
          n = t.stripes;
        isSoundOn && mixer.play("button"),
          (n[0].visible = !n[0].visible),
          (n[1].visible = !n[1].visible),
          e.animated
            ? (e.gotoAndStop(0),
              t.wire.gotoAndStop(0),
              stage.clearInterval(i["int"]))
            : (isSoundOn && mixer.play("magnet_on"),
              e.play(),
              t.wire.play(),
              (i["int"] = stage.setInterval(function () {
                var t = i.box2dBody.GetCenterPosition().Copy(),
                  n = new b2Vec2(e.x - t.x, e.y + 15 - t.y);
                n.Normalize(), n.Multiply(2e9);
                var o = new Vector(-5, 20);
                o.rotate(-i.rotation),
                  i.box2dBody.ApplyForce(
                    new b2Vec2(n.x, n.y),
                    new b2Vec2(i.x + o.x, i.y + o.y)
                  );
              }, 1)));
      },
      ifFreezeBall: function () {
        var t = levelsScripts[6],
          e = t.ball,
          i = t.magnet;
        i.animated && stage.hitTest(i, e) && t.customFreeze(e.box2dBody);
      },
      customFreeze: function (t) {
        (t.m_flags |= b2Body.e_frozenFlag),
          t.m_linearVelocity.SetZero(),
          (t.m_angularVelocity = 0);
      },
      ifBobCancelSpeed: function () {
        var t = field.bob,
          e = levelsScripts[6].ball;
        field.cancelSpeed = stage.hitTest(e, t) ? !0 : !1;
      },
      leverAction: function (t) {
        var e = levelsScripts[6],
          i = t.target;
        0 === i.currentFrame &&
          (isSoundOn && (mixer.play("lever"), mixer.play("bridge2")),
          i.setStatic(!1),
          i.cover.setStatic(!1),
          i.play(),
          moveBridge(e.bridge, "y", !0, 5, e.earth));
      },
      ifBobFalls: function () {
        field.bob.y > 250 && bobFalls();
      },
      pretick: function () {
        var t = levelsScripts[6];
        t.ifBobFalls(), t.ifBobCancelSpeed(), t.ifFreezeBall();
      },
    },
    {
      init: function () {
        var t = levelsScripts[7],
          e = getObjectByInfo("skeleton");
        e.box2dBody.GoToSleep(), (t.skeleton = e);
        var i = getObjectByInfo("btn2");
        (i.scaleX = 0.7),
          (i.scaleY = 0.7),
          (i.onenterframe = function (t) {
            2 == t.target.currentFrame && t.target.stop();
          }),
          (t.btn = i);
        var n = getObjectByInfo("slider");
        n.setStatic(!0), addHint.call(n);
        var o = getObjectByInfo("Baraban");
        (o.animDelay = 2), processSlider.call(n, o), (t.platform = o);
        var a = getObjectByInfo("electricity_10");
        (a.scaleX = 0.6), (a.scaleY = 0.6), a.play(), (t.elec = a);
        var r = getObjectByInfo("spring_lvl8"),
          s = getObjectByInfo("button_red");
        punch.call(s, r, field.bob, new b2Vec2(485e4, 0));
        var l = getObjectByInfo("bridge2_lvl8");
        l.setStatic(!0), (t.bridge2 = l), (field.cancelSpeed = !1);
        var c = getObjectByInfo("bridge_lvl8");
        c.setStatic(!0), (t.bridge = c);
        var h = getObjectByCustomInfo("button_left"),
          m = getObjectByCustomInfo("button_right");
        getObjectByInfo("button_blue_mid").setStatic(!0),
          rotateHandler.call(l.box2dBody, h, -Math.PI / 6),
          rotateHandler.call(l.box2dBody, m, Math.PI / 5);
        getObjectByInfo("box_lvl8");
        addStateBobShocked();
      },
      bobSlither: function () {
        var t = levelsScripts[7],
          e = t.bridge2,
          i = field.bob;
        i.y > 220 || (field.cancelSpeed = stage.hitTest(e, i) ? !0 : !1);
      },
      ifPressButton: function () {
        var t = levelsScripts[7],
          e = field.bob,
          i = t.btn,
          n = t.bridge;
        if (0 == i.currentFrame && stage.hitTest(e, i)) {
          isSoundOn && (mixer.play("button"), mixer.play("bridge2")),
            i.play(),
            n.setStatic(!1);
          var o = n.box2dBody,
            a = o.m_position;
          a.y -= 38;
          var r = {},
            s = stage.setInterval(function () {
              var t = o.m_rotation - 0.03,
                e = new Vector(0, 38);
              e.rotate(-t),
                (r.x = a.x + e.x),
                (r.y = a.y + e.y),
                o.SetOriginPosition(r, t),
                t < -Math.PI / 4 &&
                  (stage.clearInterval(s),
                  stage.setTimeout(function () {
                    n.setStatic(!0);
                  }, 2));
            }, 1);
        }
      },
      ifAppearSkeleton: function () {
        var t = levelsScripts[7],
          e = field.bob,
          i = t.skeleton;
        if (
          !i.animated &&
          e.x < i.x + i.width + 10 &&
          e.x > i.x + i.width &&
          e.y > 200 &&
          e.box2dBody.m_linearVelocity.x < 0
        ) {
          isSoundOn && mixer.play("lvl8_skeleton");
          for (
            var n = createRope(10, { x: 318, y: 95 }, 90),
              o = n.ropes,
              a = n.begin,
              r = 0;
            r < o.length;
            r++
          )
            o[r].box2dBody.GoToSleep(), (o[r].visible = !1);
          var s = o[o.length - 1],
            l = { x: s.x, y: s.y };
          box2DCreateRevoluteJoint(world, s.box2dBody, i.box2dBody, l),
            box2DCreateDistanceJoint(world, s.box2dBody, i.box2dBody, l, l),
            i.play(),
            stage.setTimeout(function () {
              for (var t = 0; t < o.length; t++) o[t].visible = !0;
            }, Math.floor(fps / 1.5));
          var c = stage.setInterval(function () {
            var t = a.GetCenterPosition();
            (t.y += 4),
              a.SetOriginPosition(t, 0),
              t.y > 155 && stage.clearInterval(c);
          }, 1);
          stage.setTimeout(function () {
            isSoundOn && mixer.play("bob_skeleton"),
              (e[e.state].visible = !1),
              (e.state = null),
              world.DestroyBody(e.box2dBody),
              (e.blockClick = !0);
            var t = new Sprite(bitmaps.bobAfraid, 168, 50, 15);
            (t.x = e.x + (t.width / 2 - e.width / 2)),
              (t.y = e.y - 4),
              (t.animDelay = 2),
              t.setZIndex(15),
              (t.onenterframe = function (t) {
                14 == t.target.currentFrame &&
                  t.target.animated &&
                  (t.target.stop(), showWinScreen());
              }),
              stage.addChild(t);
          }, Math.floor(fps / 1.7));
        }
      },
      pretick: function () {
        var t = levelsScripts[7];
        ifBobShocked(t.elec),
          t.bobSlither(),
          t.ifPressButton(),
          t.ifAppearSkeleton();
      },
    },
    {
      init: function () {
        for (
          var t = levelsScripts[8], e = getObjectByInfo("fly_lvl9"), i = 0;
          i < e.length;
          i++
        )
          e[i].play(), (e[i].animDelay = 2);
        (e[1].scaleX = -1), (t.flies = e);
        var n = getObjectByInfo("fire_lvl9");
        n.play(), (n.animDelay = 2), (t.fire = n);
        var o = getObjectByInfo("bbq");
        o.setStatic(!0), (t.bbq = o);
        var a = getObjectByInfo("trampoline");
        (a.onenterframe = function (t) {
          5 == t.target.currentFrame && t.target.gotoAndStop(0);
        }),
          (t.trampoline = a);
        var r = getObjectByCustomInfo("button_left"),
          s = getObjectByCustomInfo("button_right");
        moveBridgeMouseDown.call(a.box2dBody, r, 143),
          moveBridgeMouseDown.call(a.box2dBody, s, 340),
          getObjectByInfo("button_blue_mid").setStatic(!0);
        var l = getObjectByInfo("lever");
        (l.onenterframe = leverOnenterframe),
          (l.onclick = t.leverAction),
          (l.cover.scaleX = 0.75),
          (l.cover.scaleY = 0.8),
          addStateBobFly(),
          deStaticCover("lvlMapIngame"),
          deStaticCover("restartIngame"),
          deStaticCover("score");
      },
      leverAction: function (t) {
        var e = levelsScripts[8],
          i = t.target;
        0 === i.currentFrame &&
          (isSoundOn &&
            (mixer.play("lever"),
            mixer.play("bridge2"),
            mixer.play("fire", !1, !0, 3),
            stage.setTimeout(function () {
              mixer.stop(3);
            }, fps)),
          i.setStatic(!1),
          e.bbq.setStatic(!1),
          i.cover.setStatic(!1),
          i.play(),
          stage
            .createTween(
              e.fire,
              "y",
              e.fire.y,
              e.fire.y - 80,
              fps,
              Easing.quartic.easeOut
            )
            .play(),
          stage
            .createTween(
              e.flies[0],
              "y",
              e.flies[0].y,
              e.flies[0].y - 80,
              fps,
              Easing.quartic.easeOut
            )
            .play(),
          stage
            .createTween(
              e.flies[1],
              "y",
              e.flies[1].y,
              e.flies[1].y - 80,
              fps,
              Easing.quartic.easeOut
            )
            .play(),
          stage
            .createTween(
              e.bbq,
              "y",
              e.bbq.y,
              e.bbq.y - 80,
              fps,
              Easing.quartic.easeOut
            )
            .play(),
          (field.bob.noFire = !0));
      },
      jumpOnTrampoline: function () {
        var t = levelsScripts[8],
          e = field.bob,
          i = t.trampoline;
        stage.hitTest(e, i) &&
          !e.impulse &&
          i.x + i.width / 2 > e.x - 5 &&
          i.x - i.width / 2 < e.x + 5 &&
          i.y - e.y > 30 &&
          ((e.impulse = !0),
          stage.setTimeout(function () {
            e.box2dBody.ApplyImpulse(
              new b2Vec2(0, -23e5),
              e.box2dBody.GetCenterPosition()
            ),
              (e.impulse = !1),
              i.gotoAndPlay(0),
              isSoundOn && mixer.play("spring"),
              "fly" != e.state &&
                ((e.selectedState = e.state),
                (e.blockClick = !0),
                e.changeState("fly"),
                e.fly.gotoAndPlay(0));
          }, 2));
      },
      ifBobFalls: function () {
        field.bob.y > 250 && bobFalls();
      },
      ifBobOnFire: function () {
        var t = levelsScripts[8].fire,
          e = field.bob;
        !e.noFire &&
          stage.hitTest(e, t) &&
          ((e.noFire = !0),
          stage.setTimeout(function () {
            isSoundOn && mixer.play("bobOnFire"),
              (e[e.state].visible = 0),
              e.box2dBody.Freeze();
            var t = new TilesSprite(bitmaps.bobBurns_tiles, 50, 112, 16, 8, 2);
            (t.animDelay = 2),
              (t.x = e.x),
              (t.y = e.y - 33),
              (t.onenterframe = function (t) {
                var e = t.target;
                (15 == e.currentFrameX || 7 == e.currentFrameX) &&
                  (e.gotoAndPlay(9), showGameOverScreen());
              }),
              stage.addChild(t);
          }, Math.floor(fps / 3)));
      },
      ifCancelFly: function () {
        field.bob.x > 380 && (field.bob.fly.stopFly = !0);
      },
      pretick: function () {
        var t = levelsScripts[8];
        t.jumpOnTrampoline(), t.ifBobFalls(), t.ifBobOnFire(), t.ifCancelFly();
      },
    },
    {
      init: function () {
        for (
          var t = levelsScripts[9], e = getObjectByInfo("button_red"), i = 0;
          i < e.length;
          i++
        ) {
          var n = e[i];
          (n.onclick = t.toggleFan), (n.id = i);
        }
        for (var o = getObjectByInfo("fan_tiles"), i = 0; i < o.length; i++)
          3 !== i && 0 !== i && o[i].setStatic(!0);
        (t.fans = o), o[0].play();
        var a = getObjectByCustomInfo("button_down_no_hint");
        (a.onmousedown = function (t) {
          t.target.gotoAndStop(2),
            (t.target["int"] = stage.setInterval(function () {
              o[3].y < 145 && ((o[3].y += 2), (r.y += 2));
            }, 1));
        }),
          (a.onmouseup = function (t) {
            t.target.gotoAndStop(1), stage.clearInterval(t.target["int"]);
          });
        var r = getObjectByInfo("fan_lvl10"),
          s = getObjectByCustomInfo("button_up_no_hint");
        (s.onmousedown = function (t) {
          t.target.gotoAndStop(2),
            (t.target["int"] = stage.setInterval(function () {
              o[3].y > 50 && ((o[3].y -= 2), (r.y -= 2));
            }, 1));
        }),
          (s.onmouseup = function (t) {
            t.target.gotoAndStop(1), stage.clearInterval(t.target["int"]);
          }),
          (s.scaleX = -1),
          addStateBobFly();
      },
      toggleFan: function (t) {
        var e = levelsScripts[9].fans[t.target.id];
        isSoundOn && mixer.play("button"),
          e.animated
            ? (e.gotoAndStop(0),
              3 !== t.target.id && e.setStatic(!0),
              isSoundOn && mixer.play("fan_off"))
            : (3 !== t.target.id && e.setStatic(!1),
              isSoundOn && mixer.play("fan_on"),
              e.play());
      },
      ifBobHitFan: function () {
        for (
          var t = field.bob, e = levelsScripts[9].fans, i = 0;
          i < e.length;
          i++
        ) {
          var n = e[i];
          if (n.animated && stage.hitTest(n, t)) {
            if (3 !== i) {
              if (n.x + n.width / 2 - 10 < t.x) continue;
            } else if (t.x > 280 || n.y + n.width / 2 < t.y) continue;
            var o = 3 !== i ? 0 : 3e6 * Math.sin(n.rotation),
              a = 3 !== i ? 7e6 * -Math.cos(n.rotation) : 0;
            t.box2dBody.ApplyForce(new b2Vec2(o, a), new b2Vec2(t.x, t.y)),
              "fly" != t.state &&
                ((t.selectedState = t.state),
                (t.blockClick = !0),
                t.changeState("fly"),
                t.fly.gotoAndPlay(0));
            var r = !0;
          }
        }
        r ||
          ("fly" == t.state && t.fly.currentFrame < 15 && (t.fly.stopFly = !0));
      },
      pretick: function () {
        var t = levelsScripts[9];
        t.ifBobHitFan();
      },
    },
    {
      init: function () {
        var t = levelsScripts[10],
          e = createRope(16, { x: 240, y: -100 }, 9e3);
        t.ropeBegin = e.begin;
        var i = e.ropes;
        t.rope = i;
        var n = addBobState("bobSquashed", 46, 50, 11);
        (n.onenterframe = function (t) {
          var e = t.target;
          10 == e.currentFrame &&
            (console.log("switch"),
            (e.onenterframe = null),
            (e.bitmap = bitmaps.bobSquashed2),
            (e.totalFrames = 14),
            (e.width = 22));
        }),
          (n.animDelay = 2);
        var o = getObjectByInfo("ant_lvl11");
        (o.animDelay = 2), o.play();
        var a = getObjectByInfo("btn2");
        (a.onenterframe = function (t) {
          2 == t.target.currentFrame &&
            t.target.animated &&
            (t.target.stop(), t.target.setStatic(!0));
        }),
          a.setStatic(!0),
          (t.btn = a);
        var r = getObjectByInfo("button_red");
        (r.blocked = !0), (r.onclick = t.dartBtnAction), (t.dartBtn = r);
        var s = getObjectByInfo("dart");
        s.setStatic(!0), (t.dart = s);
        var l = getObjectByInfo("flap");
        (l.onenterframe = function (t) {
          8 == t.target.currentFrame &&
            ((t.target.destroy = !0), addHint.call(r), (r.blocked = !1));
        }),
          (t.flap = l);
        var c = getObjectByInfo("wall1");
        c.setStatic(!0), (c.restrict = [c.x, c.x + 119]), (t.wall1 = c);
        var h = getObjectByInfo("wall2");
        h.setStatic(!0), (h.restrict = [h.x - 119, h.x]), (t.wall2 = h);
        var m = getObjectByInfo("earth_lvl11");
        m.setStatic(!0), (t.earth = m);
        var p = t.createCatcher(i[i.length - 1]);
        (p.onenterframe = t.catching), i.push(p), (t.catcher = p);
        var u = getObjectByCustomInfo("button_down"),
          d = getObjectByCustomInfo("button_up");
        t.catchHandler.call(u),
          t.catchHandler.call(d),
          deStaticCover("lvlMapIngame"),
          deStaticCover("restartIngame"),
          deStaticCover("score"),
          deStaticCover("Walkthrough");
      },
      createCatcher: function (t) {
        var e = { x: t.x, y: t.y + 9 },
          i = createObject(
            { type: "catcher", x: t.x, y: t.y + 10, rotation: 0 },
            findObject("catcher")
          );
        return (
          box2DCreateRevoluteJoint(world, t.box2dBody, i.box2dBody, e),
          box2DCreateDistanceJoint(world, t.box2dBody, i.box2dBody, e, e),
          i
        );
      },
      catching: function (t) {
        {
          var e = field.bob,
            i = t.target;
          levelsScripts[10];
        }
        if (!i.broken && !i.catching && getDistance(e, i) < 25) {
          (field.cancelSpeed = !0), (i.catching = !0), console.log("catch!");
          var n = new b2Vec2(i.x - e.x, i.y - e.y);
          n.Normalize(), n.Multiply(5);
          var o = e.box2dBody.GetCenterPosition();
          (o.x += n.x),
            (o.y += n.y),
            e.box2dBody.SetOriginPosition(o, 0),
            console.log(n);
          var a = i.box2dBody.GetCenterPosition();
          (e.joint = box2DCreateRevoluteJoint(
            world,
            i.box2dBody,
            e.box2dBody,
            a
          )),
            (e.joint2 = box2DCreateDistanceJoint(
              world,
              i.box2dBody,
              e.box2dBody,
              a,
              a
            ));
        }
      },
      catchHandler: function () {
        var t = this,
          e = levelsScripts[10],
          i = e.ropeBegin,
          n = e.catcher;
        (t.onmouseout = function (t) {
          t.target.gotoAndStop(0), stage.clearInterval(t.target["int"]);
        }),
          (t.onmousedown = function (t) {
            t.target.gotoAndStop(2);
            var o = 2;
            t.target["int"] = stage.setInterval(function () {
              var a = i.GetCenterPosition();
              "button_down" == t.target.custom
                ? n.wallStopped
                  ? a.y < -110 && ((a.y += o), e.moveRope(e.rope, !0, o))
                  : a.y < 18 && ((a.y += o), e.moveRope(e.rope, !0, o))
                : a.y > -150 && ((a.y -= o), e.moveRope(e.rope, !1, o)),
                i.SetOriginPosition(a, 0);
            }, 1);
          }),
          (t.onmouseup = function (t) {
            t.target.gotoAndStop(1), stage.clearInterval(t.target["int"]);
          });
      },
      moveRope: function (t, e, i) {
        for (var n = (levelsScripts[10].catcher, 0); n < t.length; n++) {
          var o = t[n].box2dBody,
            a = o.GetCenterPosition(),
            r = o.GetRotation();
          e ? (a.y += i) : (a.y -= i), o.SetOriginPosition(a, r);
        }
      },
      dartBtnAction: function () {
        var t = levelsScripts[10],
          e = t.dartBtn,
          i = t.dart;
        if (!e.blocked) {
          (e.blocked = !0),
            isSoundOn && mixer.play("lvl11_dart"),
            i.setStatic(!1);
          var n;
          i.moveTo(
            500,
            i.y + 50,
            fps / 2,
            Easing.linear.easeIn,
            function () {
              i.destroy = !0;
            },
            function () {
              if (!n)
                for (var e = t.rope, o = 0; o < e.length; o++) {
                  var a = e[o];
                  if (stage.hitTest(i, a)) {
                    deleteObject(a), (n = !0), e.splice(o, 1);
                    for (
                      var r = e.splice(o, e.length - o), s = 0;
                      s < r.length;
                      s++
                    )
                      !(function (t) {
                        t.fadeTo(
                          0,
                          Math.floor(fps / 2),
                          Easing.linear.easeIn,
                          function () {
                            deleteObject(t);
                          }
                        );
                      })(r[s]);
                    return;
                  }
                }
            }
          ),
            stage.setTimeout(function () {
              (field.cancelSpeed = !1),
                (t.catcher.broken = !0),
                field.bob.joint &&
                  (world.DestroyJoint(field.bob.joint),
                  world.DestroyJoint(field.bob.joint2));
            }, Math.floor(fps / 4));
        }
      },
      ifPressButton: function () {
        var t = field.bob,
          e = levelsScripts[10],
          i = e.wall1,
          n = e.wall2;
        !e.btn.pressed &&
          stage.hitTest(t, e.btn) &&
          ((e.btn.pressed = !0),
          stage.setTimeout(function () {
            isSoundOn && (mixer.play("button2"), mixer.play("lvl3_doors")),
              e.btn.setStatic(!1),
              e.btn.play(),
              e.flap.play(),
              moveBridge(i, "x", !0, 0.45),
              moveBridge(n, "x", !1, 0.45, e.earth, function () {
                e.catcher.wallStopped = !0;
              }),
              (i.onenterframe = function (o) {
                stage.hitTest(i, t) &&
                  stage.hitTest(n, t) &&
                  t.y > i.y - i.height / 2 &&
                  !t.squashed &&
                  ((o.target.onenterframe = null),
                  (t.squashed = !0),
                  stage.setTimeout(function () {
                    t.joint &&
                      (world.DestroyJoint(t.joint),
                      world.DestroyJoint(t.joint2)),
                      t.box2dBody.Freeze(),
                      t.changeState("bobSquashed"),
                      t.bobSquashed.gotoAndPlay(0),
                      isSoundOn && mixer.play("bobFlatten"),
                      (e.catcher.broken = !0),
                      stage.setTimeout(function () {
                        stage.clearInterval(i["int"]),
                          stage.clearInterval(n["int"]),
                          stage.setTimeout(showGameOverScreen, fps);
                      }, Math.floor(1.1 * fps));
                  }, fps / 2));
              });
          }, Math.floor(fps / 12)));
      },
      pretick: function () {
        var t = levelsScripts[10];
        t.ifPressButton();
      },
    },
    {
      init: function () {
        var t = levelsScripts[11],
          e = getObjectByInfo("lever"),
          i = getObjectByInfo("trap");
        (t.trap = i), trapHandler.call(e, i);
        var n = getObjectByInfo("electricity_10");
        (n.scaleX = 0.6), (n.scaleY = 0.6), n.play(), (t.elec = n);
        var o = getObjectByCustomInfo("button_left"),
          a = getObjectByCustomInfo("button_right");
        (a.scaleX = -1),
          (a.hint.x += 2),
          (o.onclick = t.moveBox),
          (a.onclick = t.moveBox),
          (t.buttonLeft = o),
          (t.buttonRight = a);
        var r = getObjectByInfo("button_blue_down");
        (t.buttonDown = r), (r.onclick = t.buttonDownAction);
        var s = getObjectByInfo("crane");
        (s.pos = 2),
          (s.block = !1),
          (s.onenterframe = function (t) {
            var e = t.target;

            e.animated && 5 == e.currentFrame && (e.stop(), e.setStatic(!0));
          }),
          (t.crane = s);
        var l = getObjectByInfo("pump_up");
        addHint.call(l, 0, -10),
          (l.position = "up"),
          (l.onclick = t.pumpAction);
        var c = getObjectByInfo("pump_down"),
          h = getObjectByInfo("box_lvl12");
        h.box2dBody.GoToSleep(), (t.box = h);
        var m = getObjectByInfo("ball");
        (m.number = 1),
          (m.scaleX = -0.85),
          (m.scaleY = 0.8),
          m.setZIndex(14),
          (m.box2dBody.m_invI = 0),
          (m.onenterframe = function (e) {
            var i = e.target;
            6 == i.currentFrame &&
              (i.number < 6
                ? ((i.bitmap = bitmaps["ball" + i.number]), i.gotoAndStop(0))
                : (i.animated && (l.setStatic(!0), c.setStatic(!0), i.stop()),
                  t.flyBall()));
          }),
          (t.ball = m),
          addStateBobShocked(),
          addStateBobGrowl(),
          addStateBobFlatten(),
          addStateBobInTrap(),
          deStaticCover("score");
      },
      flyBall: function () {
        var t = levelsScripts[11].ball,
          e = t.box2dBody.GetCenterPosition(),
          i = t.box2dBody.GetLinearVelocity(),
          n = i.y > -60 ? -95e8 : 0;
        t.box2dBody.ApplyForce(new b2Vec2(0, n), new b2Vec2(e.x, e.y));
      },
      moveBox: function (t) {
        var e = levelsScripts[11],
          i = t.target,
          n = e.crane;
        if (!n.block) {
          if (
            (isSoundOn && mixer.play("lvl12_crane"), "button_right" == i.custom)
          ) {
            if (2 == n.pos) return;
            var o = n.x + 59;
            n.pos++;
          } else {
            if (0 == n.pos) return;
            var o = n.x - 59;
            n.pos--;
          }
          n.block = !0;
          var a = stage.createTween(
            n,
            "x",
            n.x,
            o,
            Math.floor(fps / 4),
            Easing.quintic.easeOut
          );
          a.play(),
            (a.onchange = function () {
              e.box.box2dBody.SetOriginPosition(new b2Vec2(n.x, e.box.y), 0);
            }),
            (a.onfinish = function () {
              n.boxLetGo ? e.boxLetGo() : (n.block = !1);
            });
        }
      },
      buttonDownAction: function () {
        var t = levelsScripts[11];
        (t.crane.boxLetGo = !0),
          t.crane.block ||
            (isSoundOn && mixer.play("lvl12_crane"), t.boxLetGo());
      },
      boxLetGo: function () {
        var t = levelsScripts[11],
          e = field.bob,
          i = t.box;
        t.buttonDown.gotoAndStop(0),
          t.buttonRight.gotoAndStop(0),
          t.buttonLeft.gotoAndStop(0),
          t.buttonDown.setStatic(!0),
          t.buttonRight.setStatic(!0),
          t.buttonLeft.setStatic(!0),
          t.buttonDown.hint.removeHint(),
          t.buttonRight.hint.removeHint(),
          t.buttonLeft.hint.removeHint(),
          (t.crane.block = !0),
          i.box2dBody.WakeUp(),
          t.crane.play(),
          (i["int"] = stage.setInterval(function () {
            if (!i.crushedBob) {
              if (i.box2dBody.GetLinearVelocity().Length() < 1) return;
              stage.hitTest(e, i) &&
                i.y + i.height / 2 < e.y &&
                i.x - 40 < e.x &&
                (e.changeState("BobFlatten"),
                e.BobFlatten.gotoAndPlay(0),
                e.box2dBody.Freeze(),
                stage.setTimeout(function () {
                  i.box2dBody.Freeze();
                }, Math.floor(fps / 6)),
                (e.blockClick = !0),
                (i.crushedBob = !0));
            }
          }, 1));
      },
      pumpAction: function (t) {
        var e = t.target,
          i = levelsScripts[11];
        0 === i.ball.currentFrame &&
          (isSoundOn && mixer.play("ball"),
          i.ball.play(),
          i.ball.number++,
          "up" == e.position
            ? ((e.position = "down"), (e.y += 23), (e.hint.y += 23))
            : ((e.position = "up"), (e.y -= 23), (e.hint.y -= 23)));
      },
      ifBobHitTrap: function () {
        var t = levelsScripts[11].trap;
        stage.hitTest(t, field.bob) &&
          field.bob.x > t.x &&
          t.hitBobAction &&
          t.hitBobAction();
      },
      ifBobFalls: function () {
        field.bob.y > 285 && bobFalls();
      },
      ifBobInPit: function () {
        var t = field.bob;
        !t.inPit &&
          t.y > 170 &&
          t.y < 185 &&
          t.x > 300 &&
          (t.changeState("BobGrowl"),
          t.BobGrowl.gotoAndPlay(0),
          (t.inPit = !0));
      },
      pretick: function () {
        var t = levelsScripts[11];
        t.ifBobHitTrap(), t.ifBobFalls(), t.ifBobInPit(), ifBobShocked(t.elec);
      },
    },
    {
      init: function () {
        var t = levelsScripts[12],
          e = getObjectByInfo("beetle");
        (e.scaleY = -1),
          (e.onenterframe = t.moveBeetle),
          (e.onbox2dsync = disableSpriteRotation),
          e.play(),
          (t.beetle = e);
        var i = getObjectByInfo("btn2");
        (i.scaleX = 0.9),
          (i.scaleY = 0.9),
          (i.onenterframe = function (t) {
            var e = t.target;
            1 == e.currentFrame && e.gotoAndStop(2),
              4 == e.currentFrame && e.gotoAndStop(0);
          }),
          (t.btn = i);
        var n = getObjectByInfo("spring_lvl8");
        (n.scaleX = 0.85), (n.scaleY = 0.85);
        var o = getObjectByCustomInfo("buttonSpring");
        punch.call(o, n, e, new b2Vec2(-6e5, 0));
        var a = getObjectByInfo("trolley");
        t.trolley = a;
        var r = getObjectByInfo("latch1");
        r.setStatic(!0),
          (r.position = "down"),
          addHint.call(r, -3, -21),
          (r.onclick = t.latch1Action);
        var s = getObjectByInfo("latch2");
        s.setStatic(!0), addHint.call(s, -21, 2), (s.onclick = t.latch2Action);
        var l = getObjectByInfo("bridge_lvl13");
        (l.up = !0),
          l.setStatic(!0),
          (l.restrict = [l.y, l.y + l.height]),
          (t.bridge = l);
        var c = getObjectByInfo("earth_lvl13");
        c.setStatic(!0), (t.earth = c);
        var h = getObjectByCustomInfo("buttonBridge");
        h.onclick = t.buttonBridgeAction;
        var m = getObjectByInfo("trolley_play");
        m[0].gotoAndStop(1),
          m[1].gotoAndStop(1),
          (m[1].onenterframe = function (t) {
            t.target.x = a.x;
          }),
          (t.trolleyPlays = m),
          (getObjectByInfo("log_lvl13").box2dBody.m_invI = 0),
          deStaticCover("score");
      },
      buttonBridgeAction: function () {
        var t = levelsScripts[12],
          e = t.bridge,
          i = t.earth;
        isSoundOn && mixer.play("button"),
          e.up
            ? (moveBridge(e, "y", !0, 5, i),
              (e.up = !1),
              isSoundOn && mixer.play("bridge1"))
            : (moveBridge(e, "y", !1, 5, i),
              (e.up = !0),
              isSoundOn && mixer.play("bridge2"));
      },
      latch1Action: function (t) {
        var e = t.target,
          i = e.box2dBody.GetCenterPosition(),
          n = 35;
        e.setStatic(!1),
          "up" == e.position
            ? ((e.position = "down"), (e.hint.y += n), (i.y += n))
            : ((e.position = "up"), (e.hint.y -= n), (i.y -= n)),
          e.box2dBody.SetCenterPosition(i, 0),
          stage.setTimeout(function () {
            e.setStatic(!0);
          }, 2);
      },
      latch2Action: function (t) {
        var e = t.target,
          i = e.box2dBody.GetCenterPosition();
        e.setStatic(!1),
          (e.hint.x -= 20),
          (i.x -= 20),
          e.box2dBody.SetCenterPosition(i, 0),
          (e.onclick = null),
          stage.setTimeout(function () {
            e.setStatic(!0);
          }, 2);
      },
      moveBeetle: function (t) {
        var e = t.target.box2dBody,
          i = e.GetLinearVelocity(),
          n = i.x < 40 ? 1e6 : 0;
        e.ApplyForce(new b2Vec2(n, -12e5), e.GetCenterPosition());
      },
      moveTrolley: function () {
        {
          var t = levelsScripts[12],
            e = t.btn,
            i = t.trolley,
            n = t.beetle,
            o = i.box2dBody.GetCenterPosition();
          field.bob.box2dBody;
        }
        n.x + n.width / 2 + 5 > e.x && n.x - n.width / 2 - 5 < e.x
          ? (0 === e.currentFrame &&
              (e.play(),
              isSoundOn && mixer.play("button"),
              t.trolleyPlays[0].gotoAndStop(0),
              t.trolleyPlays[1].gotoAndStop(0)),
            o.x > 258 &&
              (o.x--,
              i.box2dBody.SetOriginPosition(o, 0),
              t.controlBobSpeed(!1)))
          : (2 === e.currentFrame &&
              (e.play(),
              isSoundOn && mixer.play("button2"),
              t.trolleyPlays[0].gotoAndStop(1),
              t.trolleyPlays[1].gotoAndStop(1)),
            o.x < 342 &&
              (o.x++,
              i.box2dBody.SetOriginPosition(o, 0),
              t.controlBobSpeed(!0)));
      },
      controlBobSpeed: function (t) {
        var e = field.bob,
          i = levelsScripts[12].trolley;
        if (stage.hitTest(e, i) && e.x > i.x - i.width / 2) {
          var n = e.box2dBody.GetCenterPosition();
          t ? n.x++ : n.x--, e.box2dBody.SetOriginPosition(n, 0);
        }
      },
      ifBobFalls: function () {
        field.bob.y > 240 && bobFalls();
      },
      pretick: function () {
        var t = levelsScripts[12];
        t.moveTrolley(), t.ifBobFalls();
      },
    },
    {
      init: function () {
        var t = levelsScripts[13],
          e = getObjectByInfo("bridge_lvl14");
        e.setStatic(!0), (e.restrict = [e.x - e.width, e.x]), (t.bridge = e);
        var i = getObjectByInfo("earth_lvl14");
        i.setStatic(!0), (t.earth = i);
        var n = getObjectByInfo("lever");
        (n.side = "left"),
          (n.onclick = t.leverAction),
          (t.igor = t.createFriend("igor", { x: -20, y: 146 }, SPEED_WALK)),
          stage.setTimeout(function () {
            t.dima = t.createFriend("dima", { x: -20, y: 146 }, SPEED_WALK);
          }, 2 * fps),
          stage.setTimeout(function () {
            (t.jeka = t.createFriend("jeka", { x: 500, y: 65 }, -SPEED_WALK)),
              (t.jeka.scaleX = -1);
          }, 3 * fps),
          addStateBobGrowl(),
          deStaticCover("PanelSpeed"),
          deStaticCover("SpeedBob");
      },
      createFriend: function (t, e, i) {
        var n = createObject(
          { type: t, x: e.x, y: e.y, rotation: 0 },
          findObject(t)
        );
        return (
          (n.animDelay = 2),
          (n.onenterframe = function (e) {
            var n = e.target;
            (n.box2dBody.m_linearVelocity.x = i),
              n.y > 180 &&
                n.x < 230 &&
                n.x > 200 &&
                ((n.bitmap = bitmaps[t + 2]),
                (n.totalFrames = "jeka" == t ? 14 : 21),
                "igor" == t &&
                  ((n.height = 44),
                  (n.width = 54),
                  isSoundOn && mixer.play("igor"),
                  stage.setInterval(function () {
                    isSoundOn && mixer.play("igor");
                  }, 3 * fps)),
                "jeka" == t && (n.width = 58),
                "dima" == t &&
                  (isSoundOn && mixer.play("dima"),
                  stage.setInterval(function () {
                    isSoundOn && mixer.play("dima");
                  }, 4 * fps)),
                (n.onenterframe = null)),
              "jeka" == t &&
                n.x > 290 &&
                n.y > 250 &&
                ((n.bitmap = bitmaps.jeka4),
                (n.totalFrames = 19),
                (n.width = 54),
                (n.height = 50),
                (n.onenterframe = null));
          }),
          (n.onbox2dsync = disableSpriteRotationWithCoords),
          n
        );
      },
      leverAction: function (t) {
        var e = t.target,
          i = levelsScripts[13];
        (0 === e.currentFrame || 5 === e.currentFrame) &&
          (isSoundOn && mixer.play("lever"),
          "left" == e.side
            ? ((e.side = "right"),
              e.gotoAndPlay(0),
              (e.onenterframe = function (t) {
                5 == t.target.currentFrame && t.target.stop();
              }),
              moveBridge(i.bridge, "x", !1, 4, i.earth),
              isSoundOn && mixer.play("bridge2"))
            : ((e.side = "left"),
              e.rewindAndStop(5, 0),
              moveBridge(i.bridge, "x", !0, 4, i.earth),
              isSoundOn && mixer.play("bridge1")));
      },
      ifBobInPit: function () {
        var t = field.bob;
        !t.inPit &&
          ((t.y > 180 && t.x < 230 && t.x > 210) || (t.y < 150 && t.x > 370)) &&
          ((t.inPit = !0),
          stage.setTimeout(function () {
            t.changeState("BobGrowl"), t.BobGrowl.gotoAndPlay(0);
          }, fps / 2));
      },
      pretick: function () {
        var t = levelsScripts[13];
        t.ifBobInPit();
      },
    },
    {
      init: function () {
        var t = levelsScripts[14],
          e = getObjectByCustomInfo("button_down_no_hint");
        (e.onclick = t.rotateWheel), (e.scaleX = -1);
        var i = getObjectByCustomInfo("button_up_no_hint");
        i.onclick = t.rotateWheel;
        var n = getObjectByInfo("earth_lvl15");
        n.setZIndex(21);
        var o = getObjectByInfo("Lift");
        (o.up = !1),
          (o.scaleX = 0.9),
          (o.restrict = [o.y - 135, o.y - 4]),
          (t.lift = o);
        var a = getObjectByInfo("button_red");
        (a.onclick = t.liftButtonAction), (t.liftButton = a);
        var r = getObjectByInfo("hunter1");
        (r.animDelay = 2), r.play(), (t.hunter = r);
        var s = new Sprite(null, 14, 1);
        s.setZIndex(1),
          (s.fillColor = "#FF0000"),
          stage.addChild(s),
          (r.ray = s);
        var l = getObjectByInfo("wheel");
        (l.active = 2), (t.wheel = l);
        var c = getObjectByInfo("toy"),
          h = t.createToy2Poly(c[2].x, c[2].y);
        (h.sprite = c[2]),
          (c[2].box2dBody = h),
          (c[0].correct = { x: 0.5, y: -9 }),
          (c[1].correct = { x: -1, y: 8 }),
          (c[2].correct = { x: -0.5, y: 2 }),
          (c[3].correct = { x: -0.5, y: -1.5 });
        for (var m = 0; m < c.length; m++) {
          var p = c[m];
          p.box2dBody.GoToSleep(),
            (p.vec = {
              x: p.x - l.x + p.correct.x,
              y: p.y - l.y + p.correct.y,
            });
        }
        t.toys = c;
        var u = getObjectByInfo("lever");
        (u.onclick = t.leverAction),
          (u.onenterframe = function (t) {
            var e = t.target;
            5 == e.currentFrame && (e.stop(), e.rewindAndStop(4, 0));
          }),
          (t.wall = getObjectByCustomInfo("wall")),
          deStaticCover("lvlMapIngame"),
          deStaticCover("restartIngame"),
          deStaticCover("Walkthrough");
      },
      setLaserRay: function () {
        var t = levelsScripts[14],
          e = t.toys,
          i = t.hunter;
        if (i.ray.visible) {
          var n = 33,
            o = -15,
            a = 480,
            r = new Sprite(null, 480, 2),
            s = new Vector(240 + n, o);
          s.rotate(-i.rotation),
            (r.x = s.x + i.x),
            (r.y = s.y + i.y),
            (r.rotation = 0);
          for (var l = [], c = 0; c < e.length; c++) l.push(e[c]);
          l.push(t.lift), l.push(t.wall), l.push(field.bob);
          for (var h = [], c = 0; c < l.length; c++)
            stage.hitTest(l[c], r) && h.push(l[c]);
          for (var m, p = 480, u = 0, d = 0; d < h.length; d++)
            (m = h[d].x - i.x), p > m && ((p = m), (u = d));
          (a = p),
            "bob" == h[u].info &&
              ((field.bob.onLaser = !0), (i.ray.visible = !1), t.bobOnLaser());
          for (var y = !0; y && a > 0; )
            a--, stage.hitTestPointObject(h[u], a + i.x, i.y + o) || (y = !1);
          (a -= n),
            (i.ray.x = a / 2 + n + i.x),
            (i.ray.y = i.y + o),
            (i.ray.width = a),
            (i.ray.rotation = i.rotation);
        }
      },
      bobOnLaser: function () {
        var t = levelsScripts[14],
          e = t.hunter;
        isSoundOn && mixer.play("hunter_shot"),
          (e.bitmap = bitmaps.hunter2),
          (e.totalFrames = 9),
          (e.width = 124),
          (e.height = 66),
          (e.y -= 3),
          (e.x += 18.5),
          (e.animDelay = 1),
          e.gotoAndPlay(0),
          (e.onenterframe = function (t) {
            var e = t.target;
            6 == e.currentFrame &&
              ((e.bitmap = bitmaps.hunter3),
              (e.totalFrames = 13),
              (e.width = 82),
              (e.height = 74),
              (e.animDelay = 2),
              e.gotoAndPlay(1),
              (e.y -= 4),
              (e.x -= 23.5),
              (e.onenterframe = function (t) {
                var e = t.target;
                12 == e.currentFrame && e.gotoAndPlay(5);
              }));
          });
        var i = createObject(
          { type: "bullet", x: e.x, y: e.y - 6, rotation: 0 },
          findObject("bullet")
        );
        i.setZIndex(1),
          i.moveTo(
            i.x + 250,
            i.y,
            Math.floor(fps / 3),
            Easing.linear.easeIn,
            function () {
              isSoundOn && mixer.play("bobWounded_15lvl");
              var e = field.bob;
              (i.destroy = !0),
                (e[e.state].visible = !1),
                (e.blockClick = !0),
                stage.clearInterval(t.lift["int"]);
              var n = new TilesSprite(bitmaps.bobWounded, 100, 82, 15, 8, 2);
              (n.x = e.x + 5),
                (n.y = e.y - 7),
                (n.scaleX = -1),
                (n.animDelay = 2),
                (n.onenterframe = function (t) {
                  14 == t.target.currentFrameX &&
                    (t.target.gotoAndPlay(9), showGameOverScreen());
                }),
                stage.addChild(n);
            }
          ),
          (t.liftButton.block = !0),
          t.liftButton.hint.removeHint(),
          t.liftButton.gotoAndStop(0),
          t.liftButton.setStatic(!0);
      },
      createToy2Poly: function (t, e) {
        var i = new b2BodyDef();
        i.rotation = 0;
        for (var n = findObject("toy2"), o = 0; o < n.points.length; o++) {
          var a = n.points[o],
            r = new b2PolyDef();
          switch (o) {
            case 0:
              r.density = 1;
              break;
            case 1:
              r.density = 50;
              break;
            case 2:
              r.density = 4;
              break;
            default:
              console.log("default");
          }
          (r.restitution = n.restitution),
            (r.friction = n.friction),
            (r.vertexCount = a.length);
          for (var s = 0; s < a.length; s++)
            r.vertices[s].Set(a[s][0], a[s][1]);
          i.AddShape(r);
        }
        i.position.Set(t, e);
        var l = world.CreateBody(i);
        return (l.bodyDef = i), l;
      },
      leverAction: function (t) {
        var e = t.target,
          i = levelsScripts[14],
          n = i.toys,
          o = i.wheel;
        o.block ||
          (isSoundOn && mixer.play("lever"),
          e.play(),
          n[o.active].box2dBody.IsSleeping() && n[o.active].box2dBody.WakeUp());
      },
      rotateWheel: function (t) {
        var e,
          i = levelsScripts[14],
          n = i.wheel,
          o = i.toys;
        n.block ||
          (isSoundOn && mixer.play("lvl15_rotate_wheel"),
          -1 !== t.target.custom.indexOf("up")
            ? ((e = Math.PI / 2), 0 !== n.active ? n.active-- : (n.active = 3))
            : ((e = -Math.PI / 2),
              3 !== n.active ? n.active++ : (n.active = 0)),
          (n.block = !0),
          n.rotateBy(
            e,
            fps,
            Easing.linear.easeIn,
            function () {
              n.block = !1;
            },
            function () {
              for (var t = 0; t < o.length; t++) {
                var e = o[t];
                if (e.box2dBody.IsSleeping()) {
                  var i = new Vector(e.vec.x, e.vec.y);
                  i.rotate(-n.rotation);
                  var a = {
                    x: n.x + i.x - e.correct.x,
                    y: n.y + i.y - e.correct.y,
                  };
                  e.box2dBody.SetOriginPosition(a, 0);
                }
              }
            }
          ));
      },
      liftButtonAction: function (t) {
        var e = levelsScripts[14],
          i = e.lift;
        t.target.block ||
          (isSoundOn && mixer.play("button"),
          moveBridge(i, "y", i.up, 2),
          (i.up = !i.up));
      },
      pretick: function () {
        var t = levelsScripts[14];
        t.setLaserRay();
      },
    },
    {
      init: function () {
        var t = levelsScripts[15],
          e = addBobState("bobUfo", 48, 37, 1);
        e.setZIndex(1), (t.ufo = getObjectByInfo("ufo"));
        var i = getObjectByInfo("ufo_light_tiles");
        i.play(), i.setZIndex(20), (t.ufoLight = i);
        for (
          var n = getObjectByInfo("teleport_tiles"), o = 0;
          o < n.length;
          o++
        ) {
          var a = n[o];
          a.play(), a.setZIndex(1), (a.scaleX = 0.7), (a.scaleY = 0.7);
        }
        var r = getObjectByInfo("lever");
        (r.onenterframe = leverOnenterframe), (r.onclick = t.leverAction);
        var s = getObjectByInfo("bridge1_lvl16");
        (s.restrict = [s.y - 55, s.y]), (t.bridge1 = s);
        var l = getObjectByInfo("extraterrestrial");
        (l.onbox2dsync = disableSpriteRotationWithCoords),
          l.play(),
          (t.extraterrestrial = l),
          (l["int"] = stage.setInterval(function () {
            l.teleported || (l.box2dBody.m_linearVelocity.x = SPEED_WALK);
          }, 1));
        var c = getObjectByInfo("bridge2_lvl16");
        c.setStatic(!0), (t.bridge2 = c);
        var h = getObjectByInfo("earth_lvl16");
        h.setStatic(!0), (t.earth = h);
        var m = getObjectByInfo("button_red");
        (m.onmousedown = t.buttonBridgeAction),
          (m.onmouseup = t.buttonBridgeActionMouseUp),
          (t.buttonBridge = m),
          (t.teleport11 = getObjectByCustomInfo("teleport11")),
          (t.teleport12 = getObjectByCustomInfo("teleport12")),
          (t.teleport22 = getObjectByCustomInfo("teleport22")),
          (t.teleport21 = getObjectByCustomInfo("teleport21")),
          (t.back_orange1 = getObjectByInfo("back_orange1")),
          deStaticCover("PanelSpeed"),
          deStaticCover("SpeedBob"),
          deStaticCover("lvlMapIngame"),
          deStaticCover("restartIngame");
      },
      leverAction: function (t) {
        var e = t.target,
          i = levelsScripts[15];
        0 === e.currentFrame &&
          (isSoundOn && (mixer.play("lever"), mixer.play("bridge2")),
          e.setStatic(!1),
          e.cover.setStatic(!1),
          e.play(),
          moveBridge(i.bridge1, "y", !1, 4));
      },
      buttonBridgeAction: function (t) {
        var e = levelsScripts[15],
          i = e.bridge2,
          n = i.box2dBody;
        if (gameState == STATE_GAME) {
          isSoundOn && mixer.play("button"),
            stage.clearInterval(i["int"]),
            t.target.gotoAndStop(2);
          var o = n.GetCenterPosition();
          o.x >= 130 ||
            (i.setStatic(!1),
            e.earth.setStatic(!1),
            (i["int"] = stage.setInterval(function () {
              var t = n.GetCenterPosition();
              (t.x += 5),
                n.SetOriginPosition(t, 0),
                t.x >= 130 && stage.clearInterval(i["int"]);
            }, 1)));
        }
      },
      buttonBridgeActionMouseUp: function (t) {
        var e = levelsScripts[15],
          i = e.bridge2,
          n = i.box2dBody;
        if (gameState == STATE_GAME) {
          isSoundOn && mixer.play("button"),
            stage.clearInterval(i["int"]),
            t.target.gotoAndStop(1);
          var o = n.GetCenterPosition();
          o.x <= 60 ||
            (i["int"] = stage.setInterval(function () {
              var t = n.GetCenterPosition();
              (t.x -= 5),
                n.SetOriginPosition(t, 0),
                t.x <= 60 &&
                  (stage.clearInterval(i["int"]),
                  i.setStatic(!0),
                  e.earth.setStatic(!0));
            }, 1));
        }
      },
      teleportation: function (t, e, i) {
        var n = levelsScripts[15],
          o = n.extraterrestrial;
        if (i) var a = t.x - 7;
        else var a = t.x + 3;
        o.x > a &&
          stage.hitTest(t, o) &&
          !o.teleported &&
          ((o.teleported = !0),
          i && n.back_orange1.setZIndex(2),
          isSoundOn && mixer.play("teleport"),
          o.fadeTo(0, Math.floor(fps / 4), Easing.linear.easeIn, function () {
            o.box2dBody.SetLinearVelocity(new b2Vec2(0, 0)),
              (o.box2dBody.m_angularVelocity = 0),
              o.box2dBody.SetOriginPosition(new b2Vec2(e.x, e.y), 0),
              (o.opacity = 1),
              stage.setTimeout(function () {
                o.teleported = !1;
              }, Math.floor(fps / 2));
          }));
      },
      ufoTakesAway: function (t) {
        var e = levelsScripts[15],
          i = e.ufo;
        if (!i.take && t.x > e.ufoLight.x - 5) {
          (i.take = !0),
            isSoundOn && mixer.play("ufo_takes"),
            t == field.bob
              ? (t.changeState("bobUfo"), (t.blockClick = !0))
              : stage.clearInterval(t["int"]),
            world.DestroyBody(t.box2dBody);
          var n = stage.createTween(
            t,
            "y",
            t.y,
            t.y - 150,
            2 * fps,
            Easing.linear.easeIn
          );
          (n.onfinish = function () {
            t == field.bob ? (t[t.state].destroy = !0) : (t.destroy = !0),
              e.ufoLight.fadeTo(0, fps / 2, Easing.linear.easeIn, function () {
                e.ufoLight.destroy = !0;
                var n = stage.createTween(
                  i,
                  "y",
                  i.y,
                  i.y - 150,
                  2 * fps,
                  Easing.linear.easeIn
                );
                t == field.bob && (n.onfinish = showGameOverScreen),
                  n.play(),
                  isSoundOn && mixer.play("lvl16_ufo_bye_bye");
              });
          }),
            n.play();
        }
      },
      pretick: function () {
        var t = levelsScripts[15];
        t.ufoTakesAway(field.bob),
          t.ufoTakesAway(t.extraterrestrial),
          t.teleportation(t.teleport11, t.teleport12),
          t.teleportation(t.teleport21, t.teleport22, !0);
      },
    },
    {
      init: function () {
        var t = levelsScripts[16],
          e = getObjectByInfo("caterpillar");
        (e.box2dBody.m_invI = 0),
          e.play(),
          (e.syncX *= -1),
          (e.state = 1),
          e.setZIndex(16),
          (e["int"] = stage.setInterval(function () {
            var t = e.box2dBody;
            t.GetContactList() && (t.m_linearVelocity.x = SPEED_WALK);
          }, 1)),
          (t.caterpillar = e);
        var i = getObjectByCustomInfo("button0");
        i.onclick = t.buttonAction;
        var n = getObjectByCustomInfo("button1");
        n.onclick = t.buttonAction;
        var o = getObjectByInfo("spring_lvl17_tiles"),
          a = getObjectByInfo("button_green");
        (a.onenterframe = function (t) {
          var e = t.target;
          e.animated && 4 == e.currentFrame && (e.stop(), e.setStatic(!0));
        }),
          (t.buttonGreen = a);
        var r = getObjectByInfo("Lift");
        (r.restrict = [r.y - 125, r.y]), r.setStatic(!0), (t.lift = r);
        for (
          var s = getObjectByCustomInfo("button_spring"),
            l = getObjectByInfo("bridge_lvl17"),
            c = getObjectByInfo("btn2"),
            h = getObjectByInfo("shutter"),
            m = getObjectByInfo("holder"),
            p = 0;
          2 > p;
          p++
        ) {
          var u = l[p],
            d = c[p],
            y = h[p],
            b = m[p];
          (u.restrict = [u.y - 50, u.y - 5]),
            u.setStatic(!0),
            (d.scaleX = 0.85),
            (d.scaleY = 0.85),
            (d.onenterframe = t.buttonPressOnenter),
            (y.num = 0),
            (y.onenterframe = t.shutterOnenter),
            1 == p && (y.scaleX = -1),
            (t["bridge" + p] = u),
            (t["buttonPress" + p] = d),
            (t["shutter" + p] = y),
            (t["holder" + p] = b);
        }
        punch.call(s, o, e, new b2Vec2(0, -2e6)), deStaticCover("score");
      },
      shutterOnenter: function (t) {
        var e = t.target;
        isSoundOn && 5 == e.currentFrame && mixer.play("lvl17_shutter"),
          7 == e.currentFrame &&
            (1 == e.num ? ((e.num = 0), e.gotoAndStop(0)) : e.num++);
      },
      buttonAction: function (t) {
        var e,
          i = t.target,
          n = levelsScripts[16];
        e = -1 != i.custom.indexOf("0") ? 0 : 1;
        var o = n["buttonPress" + e],
          a = n["shutter" + e],
          r = n["bridge" + e],
          s = n["holder" + e];
        isSoundOn && mixer.play("button3"),
          2 == o.currentFrame &&
            ((a.bitmap = bitmaps.shutter2),
            (a.width = 94),
            0 == e ? (a.x += 12) : (a.x -= 12),
            (a.totalFrames = 7),
            (a.onenterframe = function (t) {
              var e = t.target;
              6 == e.currentFrame &&
                e.animated &&
                (e.stop(),
                stage.setTimeout(function () {
                  e.setStatic(!0),
                    r.setStatic(!0),
                    s.setStatic(!0),
                    i.gotoAndStop(0),
                    i.setStatic(!0);
                }, 1));
            }),
            (r.fixed = !0),
            (i.onclick = null),
            i.hint.removeHint()),
          a.play();
      },
      buttonPressOnenter: function (t) {
        var e = t.target;
        1 == e.currentFrame && e.gotoAndStop(2),
          4 == e.currentFrame && (e.gotoAndStop(0), e.setStatic(!0));
      },
      ifPressButton: function (t) {
        var e = levelsScripts[16];
        if (0 == t) var i = field.bob;
        else var i = e.caterpillar;
        var n = e["buttonPress" + t],
          o = e["bridge" + t];
        i.x > n.x - 30 && i.x < n.x + 30
          ? 0 === n.currentFrame &&
            (n.play(),
            moveBridge(o, "y", !1, 10),
            isSoundOn && (mixer.play("button"), mixer.play("bridge2")))
          : 2 === n.currentFrame &&
            (n.play(),
            o.fixed || moveBridge(o, "y", !0, 10),
            isSoundOn && (mixer.play("button2"), mixer.play("bridge1")));
      },
      ifCaterpillarPressButton: function () {
        var t = levelsScripts[16],
          e = t.caterpillar,
          i = t.buttonGreen,
          n = t.lift;
        e.y < 160 &&
          0 == i.currentFrame &&
          (isSoundOn && mixer.play("button"), i.play(), moveBridge(n, "y", !1));
      },
      ifCaterpillarEatsBob: function () {
        function t() {
          isSoundOn && mixer.play("lvl17_caterpillar");
        }
        var e = levelsScripts[16],
          i = e.caterpillar,
          n = field.bob;
        !i.eat &&
          stage.hitTest(n, i) &&
          n.x > i.x &&
          n.y + 5 > i.y &&
          (isSoundOn && mixer.play("caterpillar_eat"),
          (i.bitmap = bitmaps.caterpillar_eat1),
          (i.totalFrames = 14),
          (i.width = 122),
          (i.height = 62),
          (i.syncX = -32),
          (i.syncY = 20),
          (i.x += 29),
          (i.y -= 13),
          stage.clearInterval(i["int"]),
          (n.blockClick = !0),
          world.DestroyBody(n.box2dBody),
          stage.setTimeout(function () {
            n[n.state].visible = !1;
          }, 4 * i.animDelay),
          (i.onenterframe = function (e) {
            13 == e.target.currentFrame &&
              ((i.bitmap = bitmaps.caterpillar_move2),
              (i.totalFrames = 12),
              (i.width = 86),
              (i.height = 38),
              (i.syncX = -59),
              (i.x += 27),
              (i.syncY = 9),
              (i.y += 11),
              (i.animDelay = 2),
              i.gotoAndPlay(0),
              t(),
              stage.setTimeout(t, i.totalFrames * i.animDelay),
              stage.setTimeout(t, 2 * i.totalFrames * i.animDelay),
              stage.setTimeout(showGameOverScreen, 2 * fps));
          }),
          i.gotoAndPlay(0),
          (i.eat = !0));
      },
      pretick: function () {
        var t = levelsScripts[16];
        t.ifPressButton(0),
          t.ifPressButton(1),
          t.ifCaterpillarPressButton(),
          t.ifCaterpillarEatsBob();
      },
    },
    {
      init: function () {
        var t = levelsScripts[17],
          e = getObjectByInfo("bollMc");
        (e.scaleX = 0.9),
          (e.scaleY = 0.9),
          e.box2dBody.GoToSleep(),
          (t.ball = e);
        var i = getObjectByInfo("locker");
        addHint.call(i, 7, 24), (i.onclick = t.lockerAction), (t.locker = i);
        var n = getObjectByInfo("saw");
        addHint.call(n, 35, 0), (n.left = !1), (n.onclick = t.sawAction);
        var o = field.bob;
        o.changeState("hide"),
          o.hide.gotoAndPlay(0),
          o.forceSleep(),
          isSoundOn && mixer.play("bob_hideshell");
        var a = getObjectByInfo("log1_lvl18");
        a.box2dBody.GoToSleep(), (t.logSaw = a);
        var r = getObjectByInfo("bough");
        (r.scaleX = 0.9), (r.scaleY = 0.9), (t.bough = r);
        var s = getObjectByInfo("woodpecker_tiles");
        s.play(),
          (s.num = 2),
          (s.onclick = t.woodpeckerAction),
          (s.onenterframe = t.woodpeckerOnenter),
          (t.woodpecker = s),
          getObjectByInfo("question_mark").setStatic(!0),
          deStaticCover("score");
      },
      woodpeckerOnenter: function (t) {
        var e = t.target,
          i = levelsScripts[17];
        if (2 != e.num && e.currentFrameX == e.framesCount - 1)
          switch (e.num) {
            case 3:
              i.changeWoodpeckerImage(70, 110, 10, 5, 2, 0, -1),
                isSoundOn && mixer.play("woodpecker");
              break;
            case 4:
              i.changeWoodpeckerImage(70, 110, 10, 5, 2),
                isSoundOn && mixer.play("woodpecker");
              break;
            case 5:
              i.changeWoodpeckerImage(68, 110, 7, 7, 1, -1),
                isSoundOn && mixer.play("woodpecker");
              break;
            case 6:
              i.changeWoodpeckerImage(82, 86, 11, 11, 1, -4, -12);
              var n = createObject(
                { type: "log2_lvl18", x: 158, y: 65, rotation: 0 },
                findObject("log2_lvl18")
              );
              stage.setTimeout(function () {
                n.setZIndex(1);
              }, 1);
              break;
            case 7:
              i.changeWoodpeckerImage(78, 54, 11, 11, 1, -6, 19),
                stage.setTimeout(function () {
                  i.bough.setStatic(!0);
                }, 1);
              break;
            case 8:
              e.gotoAndPlay(1);
              break;
            default:
              console.log("default");
          }
      },
      woodpeckerAction: function (t) {
        levelsScripts[17].changeWoodpeckerImage(70, 110, 6, 6, 1, 1, 1),
          (t.target.onclick = null);
      },
      changeWoodpeckerImage: function (t, e, i, n, o, a, r) {
        var s = levelsScripts[17].woodpecker;
        (s.bitmap = bitmaps["woodpecker" + s.num]),
          (s.width = t),
          (s.height = e),
          (s.framesCount = i),
          (s.totalFrames = n),
          (s.totalLayers = o),
          a && (s.x += a),
          r && (s.y += r),
          s.gotoAndPlay(0),
          s.num++;
      },
      sawAction: function (t) {
        var e = t.target,
          i = levelsScripts[17].logSaw,
          n = i.box2dBody,
          o = e.hint;
        if (!e.blocked) {
          var a = fps / 3;
          if (
            (e.left
              ? (stage
                  .createTween(e, "x", 330, 355, a, Easing.linear.easeIn)
                  .play(),
                stage
                  .createTween(o, "x", 365, 390, a, Easing.linear.easeIn)
                  .play())
              : (stage
                  .createTween(e, "x", 355, 330, a, Easing.linear.easeIn)
                  .play(),
                stage
                  .createTween(o, "x", 390, 365, a, Easing.linear.easeIn)
                  .play()),
            (e.left = !e.left),
            !e.sawnOff)
          ) {
            isSoundOn && (e.sound = mixer.play("saw", !1, !1, 2)),
              (e.blocked = !0);
            var r = n.GetRotation(),
              s = r,
              l = new Vector(-7.5, 72);
            l.rotate(-s);
            var c = n.GetCenterPosition(),
              h = { x: c.x + l.x, y: c.y + l.y },
              m = {},
              p = stage.setInterval(function () {
                s -= 0.01;
                var t = new Vector(7.5, -72);
                t.rotate(-s),
                  (m.x = h.x + t.x),
                  (m.y = h.y + t.y),
                  n.SetOriginPosition(m, s);
              }, 1);
            stage.setTimeout(function () {
              if ((stage.clearInterval(p), (e.blocked = !1), -0.9 > s)) {
                n.WakeUp();
                var t = new Vector(0, -45);
                t.rotate(-s),
                  n.ApplyImpulse(new b2Vec2(-32e4, 0), {
                    x: m.x + t.x,
                    y: m.y + t.y,
                  }),
                  (e.sawnOff = !0);
              }
            }, a);
          }
        }
      },
      lockerAction: function (t) {
        var e = levelsScripts[17],
          i = e.ball.box2dBody,
          n = t.target;
        (n.onclick = null),
          isSoundOn && (mixer.play("lever"), mixer.play("bridge2")),
          stage.setTimeout(function () {
            i.WakeUp();
          }, Math.floor(fps / 5)),
          n.hint.removeHint();
        var o = { x: n.x - 20, y: n.y - 24 },
          a = stage.setInterval(function () {
            n.rotation -= 0.1;
            var t = new Vector(20, 24);
            t.rotate(-n.rotation),
              (n.x = o.x + t.x),
              (n.y = o.y + t.y),
              n.rotation < -1 && (stage.clearInterval(a), n.setStatic(!0));
          }, 1);
      },
      ifBobFalls: function () {
        field.bob.y > 260 && bobFalls();
      },
      pretick: function () {
        var t = levelsScripts[17];
        t.ifBobFalls();
      },
    },
    {
      init: function () {
        var t = levelsScripts[18],
          e = field.bob,
          i = new TilesSprite(bitmaps.bobSurprised, 58, 86, 14, 7, 2);
        i.setPosition(e.x, e.y),
          (i.animDelay = 2),
          (i.visible = !1),
          i.gotoAndStop(0),
          (e.bobSurprised = i),
          e.states.push(i),
          stage.addChild(i),
          (i.onenterframe = function (t) {
            13 == t.target.currentFrameX &&
              t.target.animated &&
              (t.target.stop(),
              e.changeState("hide"),
              e.hide.gotoAndPlay(0),
              stage.setTimeout(function () {
                e.blockClick = !1;
              }, e.hide.animDelay * e.hide.totalFrames - 1));
          });
        var n = getObjectByInfo("swamp");
        n.play(), (n.scaleX = 1.07), n.setZIndex(2), (n.animDelay = 2);
        var o = getObjectByInfo("bubble");
        o.play(), o.setZIndex(3), (o.animDelay = 3);
        var a = getObjectByInfo("earth1_lvl19");
        a.setZIndex(4);
        var r = getObjectByInfo("earth2_lvl19");
        t.earth2 = r;
        var s = getObjectByCustomInfo("bridge1");
        s.setZIndex(3),
          s.setStatic(!0),
          (s.restrict = [s.x - 50, s.x - 10]),
          (t.bridge1 = s);
        var l = getObjectByCustomInfo("bridge2");
        l.setStatic(!0), (l.restrict = [l.x + 10, l.x + 50]), (t.bridge2 = l);
        var c = getObjectByInfo("monster");
        (c.scaleX = -1), c.play(), (c.animDelay = 2);
        var h = getObjectByInfo("lift_lvl19");
        h.setZIndex(1), (t.lift = h);
        var m = getObjectByInfo("lever");
        (m.side = "left"),
          (m.onclick = t.leverAction),
          (m.onenterframe = function (t) {
            5 == t.target.currentFrame && t.target.stop();
          }),
          (t.log = getObjectByInfo("log_lvl19"));
        var p = getObjectByInfo("moving_fence_lvl19");
        t.fence = p;
        var u = getObjectByCustomInfo("barell").box2dBody;
        u.GoToSleep(), (t.barell = u);
        var d = getObjectByInfo("barell");
        d[0].setZIndex(1), d[1].setZIndex(1), (t.barells = d);
        var y = getObjectByInfo("button_red");
        (y.onclick = t.buttonAction), (y.num = 1), (t.button = y);
        var b = getObjectByInfo("destination");
        t.tube = b;
        var _ = b.box2dBody,
          g = h.box2dBody,
          f = g.GetCenterPosition(),
          v = _.GetCenterPosition(),
          x = new b2Vec2(f.x, f.y - 88),
          S = new b2Vec2(v.x, v.y - 235);
        t.createPulleyJoint(world, g, _, x, S, f, v, 200, 250);
        var w = getObjectByInfo("tube2_lvl19");
        (w.onenterframe = function (t) {
          var e = t.target;
          (e.x = b.x - 5), (e.y = b.y - 102);
        }),
          (t.tube2 = w),
          (e.blockClick = !0),
          stage.setTimeout(function () {
            stage.setTimeout(function () {
              isSoundOn && mixer.play("bob_skeleton");
            }, 5 * e.bobSurprised.animDelay),
              e.changeState("bobSurprised"),
              e.bobSurprised.gotoAndPlay(0),
              e.forceSleep();
          }, 2 * fps),
          deStaticCover("lvlMapIngame"),
          deStaticCover("restartIngame"),
          deStaticCover("Lvl.png"),
          deStaticCover("score"),
          addStateBobFlatten();
      },
      createPulleyJoint: function (t, e, i, n, o, a, r, s, l) {
        var c = new b2PulleyJointDef();
        return (
          (c.body1 = e),
          (c.body2 = i),
          (c.collideConnected = !0),
          (c.groundPoint1 = n),
          (c.groundPoint2 = o),
          (c.anchorPoint1 = a),
          (c.anchorPoint2 = r),
          (c.maxLength1 = s),
          (c.maxLength2 = l),
          (c.ratio = 1),
          t.CreateJoint(c)
        );
      },
      buttonAction: function (t) {
        var e = t.target,
          i = levelsScripts[18];
        e.block ||
          ((e.block = !0),
          isSoundOn && mixer.play("button3"),
          2 !== e.num
            ? (e.num++,
              stage.setTimeout(function () {
                i.barell.WakeUp(), i.rotateFence(!1);
              }, 1.5 * fps))
            : ((e.onclick =
                e.onmousedown =
                e.onmouseup =
                e.onmouseout =
                e.onmouseover =
                  null),
              e.gotoAndStop(0),
              e.hint.removeHint()),
          i.rotateFence(!0));
      },
      rotateFence: function (t) {
        var e = levelsScripts[18],
          i = e.fence.box2dBody,
          n = i.GetRotation(),
          o = n,
          a = new Vector(9, 3);
        a.rotate(-o);
        var r = i.GetCenterPosition(),
          s = { x: r.x + a.x, y: r.y + a.y },
          l = {},
          c = stage.setInterval(function () {
            t ? (o -= 0.2) : (o += 0.2);
            var n = new Vector(-9, -3);
            n.rotate(-o),
              (l.x = s.x + n.x),
              (l.y = s.y + n.y),
              i.SetOriginPosition(l, o),
              ((t && -1.2 > o) || (!t && o > -0.2)) &&
                (stage.clearInterval(c), t || (e.button.block = !1));
          }, 1);
      },
      leverAction: function (t) {
        var e = t.target,
          i = levelsScripts[18];
        (0 === e.currentFrame || 5 === e.currentFrame) &&
          (isSoundOn && mixer.play("lever"),
          "left" == e.side
            ? ((e.side = "right"),
              e.gotoAndPlay(0),
              moveBridge(i.bridge1, "x", !1, 10),
              moveBridge(i.bridge2, "x", !0, 10),
              isSoundOn && mixer.play("bridge2"))
            : ((e.side = "left"),
              e.rewindAndStop(5, 0),
              moveBridge(i.bridge1, "x", !0, 10),
              moveBridge(i.bridge2, "x", !1, 10),
              isSoundOn && mixer.play("bridge1")));
      },
      ifBobMonster: function () {
        var t = field.bob;
        if (!t.monster && t.y > 248) {
          (t.monster = !0),
            (t.blockClick = !0),
            (t[t.state].visible = !1),
            world.DestroyBody(t.box2dBody),
            isSoundOn && mixer.play("bobMonster");
          var e = new TilesSprite(bitmaps.bobMonster, 128, 98, 16, 8, 2);
          (e.x = t.x),
            (e.y = t.y),
            (e.onenterframe = function (e) {
              if (14 == e.target.currentFrameX) {
                e.target.destroy = !0;
                var i = new Sprite(bitmaps.bobMonster2, 76, 56, 12);
                (i.x = t.x),
                  (i.y = t.y - 11),
                  (i.animDelay = 2),
                  stage.addChild(i),
                  stage.setTimeout(showGameOverScreen, 2 * fps);
              }
            }),
            stage.addChild(e);
        }
      },
      ifLogGoToSleep: function () {
        var t,
          e = levelsScripts[18],
          i = e.log.box2dBody;
        if ((t = i.GetContactList()))
          for (t; t; t = t.next)
            t.other.sprite && "sleep" == t.other.sprite.custom && i.GoToSleep();
      },
      ifBobFlatten: function () {
        var t = field.bob,
          e = levelsScripts[18],
          i = e.lift;
        if (stage.hitTest(t, i) && i.x + i.width / 2 + 16 > t.x) {
          if (
            (stage.setTimeout(function () {
              i.box2dBody.GoToSleep(), e.tube.box2dBody.GoToSleep();
            }, fps / 2),
            i.crushedBob)
          )
            return;
          (i.crushedBob = !0),
            (t.blockClick = !0),
            t.box2dBody.Freeze(),
            stage.setTimeout(function () {
              t.changeState("BobFlatten"), t.BobFlatten.gotoAndPlay(0);
            }, Math.floor(fps / 8));
        }
      },
      ifBobCancelSpeed: function () {
        var t = field.bob,
          e = levelsScripts[18].tube2;
        field.cancelSpeed = t.y - 80 < e.y && stage.hitTest(t, e) ? !0 : !1;
      },
      ifBarelsFall: function () {
        for (
          var t = levelsScripts[18], e = t.barells, i = 0;
          i < e.length;
          i++
        ) {
          var n = e[i];
          !n.fall &&
            n.y > 240 &&
            ((n.fall = !0), isSoundOn && mixer.play("lvl19_water"));
        }
      },
      pretick: function () {
        var t = levelsScripts[18];
        t.ifBobMonster(),
          t.ifLogGoToSleep(),
          t.ifBobFlatten(),
          t.ifBobCancelSpeed(),
          t.ifBarelsFall();
      },
    },
    {
      init: function () {
        var t = levelsScripts[19],
          e = field.bob,
          i = new TilesSprite(bitmaps.bobWinks, 50, 42, 38, 19, 2);
        i.setPosition(e.x, e.y),
          (i.visible = !1),
          i.gotoAndStop(0),
          (e.bobWinks = i),
          e.states.push(i),
          stage.addChild(i),
          (i.onenterframe = function (t) {
            37 == t.target.currentFrameX &&
              t.target.animated &&
              (t.target.stop(), showWinScreen());
          });
        var n = getObjectByInfo("grandpa");
        (n.scaleX = -1), (n.animDelay = 2), n.play(), (t.grandpa = n);
        var o = getObjectByInfo("conveyor");
        o.play(), (t.conveyor = o);
        var a = getObjectByInfo("Lift");
        (a.up = !0),
          (a.restrict = [a.y - 1, a.y + 135]),
          a.setStatic(!0),
          (t.lift = a);
        var r = getObjectByCustomInfo("button_lift");
        (r.onclick = t.buttonLiftAction), (t.present = null), t.createPresent();
        for (var s = 1; 3 >= s; s++) {
          var l = getObjectByCustomInfo("spring" + s),
            c = getObjectByCustomInfo("button_spring" + s);
          switch (s) {
            case 1:
              var h = new b2Vec2(3e5, 0);
              break;
            case 2:
              var h = new b2Vec2(-135e3, 0);
              break;
            case 3:
              var h = new b2Vec2(0, -195e3);
          }
          punch.call(c, l, t.present, h);
        }
        stage.setInterval(t.createPresent, fps),
          (t.catcher = getObjectByInfo("catcher_lvl20"));
        var m = getObjectByCustomInfo("button_catch");
        (m.onclick = t.buttonCatchAction),
          (t.buttonCatch = m),
          deStaticCover("score");
      },
      buttonCatchAction: function (t) {
        var e = t.target,
          i = levelsScripts[19],
          n = i.catcher,
          o = i.present;
        if ((isSoundOn && mixer.play("button3"), !e.block)) {
          isSoundOn && mixer.play("lvl20_catcher"), (e.block = !0);
          var a = n.y,
            r = 68,
            s = Easing.linear.easeIn,
            l = Math.floor(0.65 * fps),
            c = stage.createTween(n, "y", a, a + r, l, s),
            h = stage.createTween(n, "y", a + r, a, l, s);
          c.play(),
            (c.onfinish = function () {
              o && o.x - o.width / 2 < n.x - 3 && o.x + o.width / 2 > n.x + 1
                ? ((o.catching = !0),
                  (o.vec = new Vector(o.x - n.x, o.y - n.y + 3)),
                  (h.onchange = function () {
                    var t = {};
                    (t.x = n.x + o.vec.x),
                      (t.y = n.y + o.vec.y),
                      o.box2dBody.SetOriginPosition(t, 0),
                      o.box2dBody.GoToSleep();
                  }))
                : (o.catching = !1),
                h.play();
            }),
            (h.onfinish = function () {
              o.catching || (e.block = !1);
            });
        }
      },
      createPresent: function () {
        var t = levelsScripts[19];
        if (!t.present) {
          var e = createObject(
            { type: "present", x: -10, y: 230, rotation: 0 },
            findObject("present")
          );
          e.setZIndex(1),
            (e.box2dBody.m_invI = 0),
            (e["int"] = stage.setInterval(function () {
              (e.box2dBody.m_linearVelocity.x = 0.76 * SPEED_WALK),
                stage.hitTest(t.conveyor, e) ||
                  (stage.clearInterval(e["int"]),
                  (e.int1 = stage.setInterval(function () {
                    e.y > 350 &&
                      (stage.clearInterval(e.int1),
                      (e.destroy = !0),
                      (t.present = null));
                  }, 1)));
            }, 1)),
            (t.present = e);
        }
      },
      buttonLiftAction: function () {
        var t = levelsScripts[19].lift;
        isSoundOn && mixer.play("button3"),
          moveBridge(t, "y", t.up, 2),
          (t.up = !t.up);
      },
      ifGrandpaKicksBob: function () {
        var t = levelsScripts[19],
          e = t.grandpa,
          i = field.bob,
          n = i.box2dBody;
        stage.hitTest(i, e) &&
          !i.kicked &&
          ((i.kicked = !0),
          isSoundOn && mixer.play("punch"),
          stage.setTimeout(function () {
            n.ApplyImpulse(new b2Vec2(-2e6, -2e6), i),
              stage.setTimeout(function () {
                i.kicked = !1;
              }, fps / 2);
          }, 2 * e.animDelay),
          t.changeGrandpaImage(bitmaps.grandpaAngry, 80, 66, 9, -12.5, -1.5),
          (e.onenterframe = function (i) {
            8 == i.target.currentFrame &&
              (isSoundOn && mixer.play("lvl20_no"),
              t.changeGrandpaImage(bitmaps.grandpaAngry2, 66, 50, 7, 6, 1.5),
              (e.onenterframe = function (i) {
                6 == i.target.currentFrame &&
                  (t.changeGrandpaImage(bitmaps.grandpa, 54, 50, 20, 6.5),
                  (e.onenterframe = null),
                  t.addPresentThoughts());
              }));
          }));
      },
      addPresentThoughts: function () {
        var t = levelsScripts[19].grandpa,
          e = new Sprite(bitmaps.present_thoughts, 64, 50, 5);
        (e.x = t.x - 43),
          (e.y = t.y - 30),
          (e.scaleX = 0.5),
          (e.scaleY = 0.5),
          (e.opacity = 0.1),
          stage.addChild(e);
        var i = Math.floor(fps / 6);
        e.fadeTo(1, i, Easing.linear.easeIn),
          e.scaleTo(1, i, Easing.linear.easeIn, function () {
            stage.setTimeout(function () {
              e.fadeTo(0.3, 2 * i, Easing.linear.easeIn),
                e.scaleTo(0.3, 2 * i, Easing.linear.easeIn, function () {
                  e.destroy = !0;
                });
            }, 1.5 * fps);
          });
      },
      changeGrandpaImage: function (t, e, i, n, o, a) {
        var r = levelsScripts[19].grandpa;
        (r.bitmap = t),
          (r.width = e),
          (r.height = i),
          (r.totalFrames = n),
          o && (r.x += o),
          a && (r.y += a),
          r.gotoAndPlay(0);
      },
      ifBobFalls: function () {
        field.bob.y > 245 && bobFalls();
      },
      ifPresentHitGrandpa: function () {
        var t = levelsScripts[19],
          e = t.grandpa,
          i = field.bob;
        t.present &&
          !e.happy &&
          stage.hitTest(t.present, e) &&
          ((e.happy = !0),
          isSoundOn && mixer.play("grandfather_gift", !1, !1, 3),
          t.changeGrandpaImage(bitmaps.grandpaHappy, 54, 56, 7),
          i.changeState("bobWinks"),
          i.bobWinks.gotoAndPlay(0),
          (i.speed = SPEED_WALK / 2),
          stage.setTimeout(function () {
            i.speed = 0;
          }, fps / 2),
          (i.blockClick = !0));
      },
      pretick: function () {
        var t = levelsScripts[19];
        t.ifGrandpaKicksBob(), t.ifBobFalls(), t.ifPresentHitGrandpa();
      },
    },
  ],
  stage,
  world,
  GET,
  LANDSCAPE_MODE = !0,
  bitmaps,
  width = 480,
  height = 320,
  fps = 24,
  gameState,
  STATE_SPLASH = 0,
  STATE_GAME = 1,
  STATE_MENU = 2,
  STATE_SELECT_LEVEL = 3,
  STATE_GAME_LOGO = 4,
  STATE_VICTORY = 5,
  STATE_GAME_OVER = 6,
  STATE_COMICS = 7,
  STATE_FINAL = 8,
  STATE_CREDITS = 9,
  STATE_SPLASH_LOGO = 10,
  comics,
  field,
  currentLevel,
  screenWidthCoef,
  screenHeightCoef,
  gameScore,
  totalScore,
  SPEED_WALK = 1.5 * fps,
  SPEED_RUN = 3 * fps,
  MORE_GAMES_URL = "http://www.a10.com/",
  WALKTHROUGH_URL =
    "http://www.a10.com/walkthrough-games/snail-bob-mobile-walkthrough",
  SNAIL_BOB1_URL = "",
  mixer,
  isMusicOn,
  isSoundOn,
  loopSound,
  showDebugDraw = !1,
  firstLevel,
  editorLevel = 7,
  isWebAudioSupport = AudioMixer.isWebAudioSupport();
(window.onload = function () {
  (GET = Utils.parseGet()),
    Utils.addMobileListeners(LANDSCAPE_MODE),
    Utils.mobileCorrectPixelRatio(),
    Utils.addFitLayoutListeners(),
    ExternalAPI.init(
      {
        gameId: "cf6d62af468b44ffbcb38b0f9e232f7e",
        userId: "25FAF025-4828-439B-A457-EBDAA0CEB168-s1",
      },
      startLoad
    ) || setTimeout(startLoad, 600);
}),
  (Sprite.prototype.rewindAndStop = function (t, e) {
    var i = this;
    (this.animated = !1), (this.currentFrame = t);
    var n = e ? e : 0,
      o = stage.setInterval(function () {
        i.prevFrame(),
          (i.currentFrame == n || i.animated) && stage.clearInterval(o);
      }, this.animDelay);
  }),
  (Sprite.prototype.prevFrame = function () {
    this.dispatchEvent("enterframe", { target: this }),
      this.history && !this.history.created && this.updateHistory(),
      0 == this.currentFrame
        ? (this.currentFrame = this.totalFrames - 1)
        : this.currentFrame--;
  }),
  (Sprite.prototype.setStatic = function (t) {
    this["static"] != t && ((this["static"] = t), (field.rebuildBack = !0));
  });
var SnailBob = function () {
    var t = this,
      e = getBobLocation();
    this.obj = createObject(
      { type: "Bob", x: e.x, y: e.y, rotation: 0 },
      findObject("Bob")
    );
    var i = t.obj;
    (i.states = []),
      (i.onbox2dsync = disableSpriteRotation),
      (i.speed = SPEED_WALK),
      (i.selectedSpeed = 1),
      (i.opacity = 0),
      (i.direction = "right"),
      (i.state = "walk");
    var n = new Sprite(bitmaps.BobGo, 50, 40, 17);
    n.setPosition(i.x, i.y),
      n.setZIndex(15),
      (n.animDelay = 2),
      n.gotoAndPlay(3),
      (n.onenterframe = function (t) {
        16 == t.target.currentFrame && t.target.gotoAndPlay(3);
      }),
      (i.walk = n),
      i.states.push(n),
      stage.addChild(n);
    var o = new Sprite(bitmaps.BobRun, 57, 50, 19);
    o.setPosition(i.x, i.y),
      (o.animDelay = 1),
      o.setZIndex(15),
      (o.visible = !1),
      o.gotoAndPlay(3),
      (o.onenterframe = function (t) {
        15 == t.target.currentFrame && t.target.gotoAndPlay(3);
      }),
      (i.run = o),
      i.states.push(o),
      stage.addChild(o);
    var a = new Sprite(bitmaps.BobHide, 57, 42, 11);
    a.setPosition(i.x, i.y),
      (a.animDelay = 2),
      (a.visible = !1),
      a.setZIndex(15),
      (a.onenterframe = function (t) {
        10 == t.target.currentFrame && t.target.gotoAndStop(10);
      }),
      (i.hide = a),
      i.states.push(a),
      stage.addChild(a);
    var r = new Sprite(bitmaps.BobHide, 57, 42, 11);
    return (
      r.setPosition(i.x, i.y),
      (r.animDelay = 2),
      (r.visible = !1),
      r.setZIndex(15),
      (r.onenterframe = function (t) {
        0 == t.target.currentFrame && t.target.gotoAndStop(0);
      }),
      (i.show = r),
      i.states.push(r),
      stage.addChild(r),
      (i.changeState = function (t) {
        i[t].scaleX = "left" != i.direction || i[t].forbidScale ? 1 : -1;
        var e = i.state;
        stage.setTimeout(function () {
          i[e].visible = !1;
        }, 1),
          (i[t].visible = !0),
          (i.state = t);
      }),
      (i.box2dBody.m_world.m_allowSleep = !1),
      (i.forceSleep = function () {
        (i.speed = 0), (i.isAsleep = !0);
      }),
      (i.forceWakeUp = function () {
        (i.speed = 1 == i.selectedSpeed ? SPEED_WALK : SPEED_RUN),
          "left" == i.direction && (i.speed *= -1),
          i.box2dBody.WakeUp(),
          (i.isAsleep = !1);
      }),
      (i.onclick = function (t) {
        if (!i.blockClick) {
          {
            i.onclick;
          }
          (i.blockClick = !0),
            i.isAsleep
              ? (stage.setTimeout(function () {
                  isSoundOn && mixer.play("bob_outshell");
                }, 4 * r.animDelay),
                t.target.changeState("show"),
                i.show.rewindAndStop(10),
                stage.setTimeout(function () {
                  if ("show" == i.state && i[i.state].visible) {
                    var e = 1 == i.selectedSpeed ? "walk" : "run";
                    t.target.changeState(e),
                      i.forceWakeUp(),
                      (i.blockClick = !1);
                  }
                }, 12 * r.animDelay))
              : (stage.setTimeout(function () {
                  isSoundOn && mixer.play("bob_hideshell");
                }, 2 * r.animDelay),
                t.target.changeState("hide"),
                i.hide.gotoAndPlay(0),
                i.forceSleep(),
                stage.setTimeout(function () {
                  i.blockClick = !1;
                }, 12 * a.animDelay));
        }
      }),
      (i.synchPosition = function () {
        for (var t = 0, e = i.states.length; e > t; t++)
          i.states[t].setPosition(i.x, i.y);
        if (!i.isAsleep && i.box2dBody.IsSleeping()) {
          var n = i.box2dBody.GetCenterPosition();
          (n.y -= 0.1),
            i.box2dBody.SetCenterPosition(n, 0),
            i.box2dBody.WakeUp();
        }
      }),
      i
    );
  },
  GameField = function () {
    var t = this;
    (this.init = function (e, i) {
      (world = box2DCreateWorld()),
        (b2Settings.b2_timeToSleep = 0.05),
        (b2Settings.b2_linearSleepTolerance = 1),
        (b2Settings.b2_angularSleepTolerance = 0.1),
        createStage(),
        t.fillGameBackground();
      var n, o;
      if (
        (i && ((e = 0), (levels = [i]), (gameState = STATE_GAME)),
        (n = levels[e].objects),
        (o = levels[e].joints),
        levels[e])
      ) {
        curLevel = e;
        for (var a, r, s = 0; s < n.length; s++)
          (a = n[s]), (r = findObject(a.type)), createObject(a, r);
        if (o)
          for (var l, c, h, m, s = 0; s < o.length; s++)
            (c = o[s]),
              (h = getBodyByPoint(c.point1)),
              (m = getBodyByPoint(c.point2 ? c.point2 : c.point1, h)),
              0 == c.type &&
                (l = box2DCreateRevoluteJoint(world, h, m, c.point1, c.custom)),
              1 == c.type &&
                (l = box2DCreateDistanceJoint(world, h, m, c.point1, c.point2)),
              2 == c.type &&
                (l = box2DCreatePrismaticJoint(
                  world,
                  h,
                  m,
                  c.point2,
                  c.custom
                ));
        hideInvisibleImg(),
          stopAnimations(),
          t.setBobDestination(),
          (t.bob = new SnailBob()),
          (gameScore = 301),
          (loopSound = !1);
        var p =
          1 != GET.debug
            ? levelsScripts[currentLevel - 1]
            : levelsScripts[editorLevel - 1];
        p.init(),
          p.pretick && stage.addEventListener("pretick", p.pretick),
          p.posttick && stage.addEventListener("posttick", p.posttick);
        var u = new SimpleText(bitmaps.lvl_numbs, 15, 14);
        (u.align = u.ALIGN_CENTER), (u.x = 461), (u.y = 10), u.write(e + 1);
        var d = new Sprite(bitmaps.soundButton, 46, 46, 2);
        (d.x = 115),
          (d.y = 297),
          d.gotoAndStop(isMusicOn ? 0 : 1),
          (d.onclick = toggleSound),
          stage.addChild(d),
          buildBackground(),
          stage.start(),
          drawScore();
      }
    }),
      (this.setBobDestination = function () {
        for (var t = 0, e = stage.objects.length; e > t; t++) {
          var i = stage.objects[t];
          if ("destination" == i.info) {
            if ((stage.setZIndex(i, 20), (field.destination = i), i.custom))
              return;
            var n = new Vector(2, 8);
            n.rotate(-i.rotation);
            var o = new Sprite(bitmaps.backTube2, 56, 55);
            return (
              o.setPosition(i.x + n.x, i.y + n.y),
              (o.rotation = i.rotation),
              o.setZIndex(5),
              void stage.addChild(o)
            );
          }
        }
      });
  };
GameField.prototype.fillGameBackground = function () {
  function t() {
    var t = field.bob;
    this.locked ||
      ((this.locked = !0),
      this === n
        ? ((o.locked = !1),
          s.gotoAndStop(0),
          (t.selectedSpeed = 1),
          "run" == t.state && t.changeState("walk"),
          isSoundOn && mixer.play("speed1"),
          (a.x = 56))
        : ((n.locked = !1),
          s.gotoAndStop(1),
          (t.selectedSpeed = 2),
          "walk" == t.state && t.changeState("run"),
          isSoundOn && mixer.play("speed2"),
          (a.x = 85)),
      t.isAsleep ||
        (e.bob.speed = "right" == e.bob.direction ? this.value : -this.value),
      buildBackground());
  }
  var e = this,
    i =
      1 != GET.debug
        ? new Sprite(bitmaps["Lvl" + currentLevel + "_back"], 480, 320)
        : new Sprite(bitmaps["Lvl" + editorLevel + "_back"], 480, 320);
  i.setPosition(getStageCenter(), getStageHeightCenter()),
    (i["static"] = !0),
    stage.addChild(i);
  var n = new Sprite(bitmaps.SspeedStandardBtn, 28, 28);
  n.setPosition(56.5, 21.5),
    (n.value = SPEED_WALK),
    (n.onclick = t),
    (n.locked = !0),
    (n["static"] = !0),
    (e.speedHandler = n),
    stage.addChild(n);
  var o = new Sprite(bitmaps.SpeedFastBtn, 29, 30);
  o.setPosition(86.5, 22),
    (o.value = SPEED_RUN),
    (o["static"] = !0),
    (o.onclick = t),
    stage.addChild(o);
  var a = new Sprite(bitmaps.SpeedIndicatorMc, 31, 37);
  (a.x = 56), (a.y = 16), (a["static"] = !0), stage.addChild(a);
  var r = new Sprite(bitmaps.PanelSpeed, 41, 52);
  (r.x = 20.5), (r.y = 26), (r["static"] = !0), stage.addChild(r);
  var s = new Sprite(bitmaps.SpeedBob, 44, 34, 2);
  (s.x = 16),
    (s.y = 25),
    s.gotoAndStop(0),
    (s["static"] = !0),
    stage.addChild(s),
    (e.speedHandler = [n, o]);
  var l = new Sprite(bitmaps.Lvl, 81, 25);
  (l.x = 440), (l.y = 12), (l["static"] = !0), stage.addChild(l);
  var c = new Sprite(bitmaps.score, 114, 45);
  (c.x = 240), (c.y = 303), (c["static"] = !0), stage.addChild(c);
  var h = new Sprite(bitmaps.lvlMapIngame, 45, 45);
  (h.x = 25),
    (h.y = 297),
    (h.onclick = function () {
      return mixer.stop(1), (gameState = STATE_SELECT_LEVEL), createScene(), !1;
    }),
    (h["static"] = !0),
    stage.addChild(h);
  var m = new Sprite(bitmaps.restartIngame, 45, 45);
  (m.x = 70),
    (m.y = 297),
    (m.onclick = function () {
      mixer.stop(1), (comics = !0), prepareLevel(), (comics = !1);
    }),
    (m["static"] = !0),
    stage.addChild(m);
  var p = new Sprite(bitmaps.WalkthroughButton, 91, 37);
  p.setPosition(stage.screenWidth - 45, stage.screenHeight - 16),
    (p["static"] = !0),
    (p.onclick = showWalkthrough),
    stage.addChild(p);
};
var tmScore,
  scoreText,
  MobileAPI = {
    exec: function () {
      if ("funtomic" != ExternalAPI.type) {
        var t = arguments[0];
        if ("exec" != t && "function" == typeof MobileAPI[t])
          try {
            return MobileAPI[t].apply(
              MobileAPI,
              Utils.getFunctionArguments(arguments, 1)
            );
          } catch (e) {
            return !1;
          }
      }
    },
    gameStarted: function () {
      window.mobileAPI.events.started();
    },
    getScore: function () {
      return window.mobileAPI.getScore();
    },
    setScore: function (t) {
      window.mobileAPI.setScore(t);
    },
    scored: function (t) {
      window.mobileAPI.events.scored(t);
    },
    levelUp: function (t) {
      window.mobileAPI.events.levelup(!0, function () {
        "function" == typeof t && t();
      });
    },
    gameOver: function (t) {
      window.mobileAPI.events.gameover(!0, function () {
        "function" == typeof t && t();
      });
    },
  };
