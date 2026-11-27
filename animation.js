(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"animation_atlas_1", frames: [[0,4034,4000,2300],[4002,4845,3440,1369],[4002,6216,3440,1369],[0,6336,3440,1369],[3026,1629,3279,1640],[4002,3271,3143,1572],[3026,0,3795,1627],[0,0,3024,4032]]},
		{name:"animation_atlas_2", frames: [[1002,2914,400,500],[3442,0,650,1063],[0,0,3440,1369],[2065,1371,1387,1110],[0,1371,2063,1541],[0,2914,1000,1000],[2065,2483,1064,1064]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.Image = function() {
	this.initialize(ss["animation_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.AdobeStock_2159767553 = function() {
	this.initialize(ss["animation_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.ff = function() {
	this.initialize(ss["animation_atlas_2"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ffxiv_26112026_232406_167 = function() {
	this.initialize(ss["animation_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.ffxiv_26112026_233038_080 = function() {
	this.initialize(ss["animation_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.ffxiv_26112026_234657_533 = function() {
	this.initialize(ss["animation_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.ffxiv_27112026_000048_285 = function() {
	this.initialize(ss["animation_atlas_2"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.fleur1 = function() {
	this.initialize(ss["animation_atlas_2"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.fleur2 = function() {
	this.initialize(ss["animation_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.fleur3 = function() {
	this.initialize(ss["animation_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.fleur4 = function() {
	this.initialize(ss["animation_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.fougere1 = function() {
	this.initialize(ss["animation_atlas_2"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.randoline = function() {
	this.initialize(ss["animation_atlas_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.Smiski = function() {
	this.initialize(ss["animation_atlas_2"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.Smiski2 = function() {
	this.initialize(ss["animation_atlas_2"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.vagues = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AEfAHIgBAAQiQiCiGCCIgEADQicCMiTiPIAAAAQiQiCiHCCQgDADgEAAQgEAAgDgDQgDgDAAgEQAAgEADgCQCUiRCfCQIAAABQCHCBCQiCIAEgCQCRiMCdCOIAAABQCHCBCQiCQADgCAEAAQAEAAADADQADADAAADQAAAEgDADQhPBIhNAAQhMAAhKhIg");
	this.shape.setTransform(76.375,0.0062);

	this.timeline.addTween(cjs.Tween.get(this.shape).to({_off:true},1).wait(59));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(16.8,-7.9,161.7,15.9);


(lib.Symbole10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.fleur3();
	this.instance.setTransform(0,0,0.1783,0.1783);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbole10, new cjs.Rectangle(0,0,560.5,280.3), null);


(lib.Symbole9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.fleur4();
	this.instance.setTransform(0,0,0.165,0.165);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbole9, new cjs.Rectangle(0,0,626.1,268.4), null);


(lib.Symbole8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.fleur2();
	this.instance.setTransform(0,0,0.1684,0.1684);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbole8, new cjs.Rectangle(0,0,552.2,276.2), null);


(lib.Symbole7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.fleur1();
	this.instance.setTransform(0,0,0.256,0.256);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbole7, new cjs.Rectangle(0,0,355,284.1), null);


(lib.Symbole1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.047)").s().p("Au9O+QmNmMAAoyQAAoxGNmMQBBhCBIg4QFhkTHTAAQIyAAGMGNQGNGMAAIxQAAIymNGMQkhEhl4BPQiMAdiZAAQoxAAmMmNg");
	this.shape.setTransform(135.5,135.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(120));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,271,271);


(lib.randoline_halo = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.randoline();
	this.instance.setTransform(0,0,0.3573,0.3573);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.randoline_halo, new cjs.Rectangle(0,0,1080.6,1440.8), null);


(lib.portesai = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// portes_ai
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#664E46").ss(13).p("EAAAg0zMAAABpn");
	this.shape.setTransform(404.75,357.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#664E46").ss(13).p("EAAAg0yMAAABpl");
	this.shape_1.setTransform(278.45,358.275);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#664E46").ss(13).p("EAAAg0yMAAABpl");
	this.shape_2.setTransform(152.55,358.275);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#664E46").s().p("EgndAA2IAAhrMBO6AAAIAABrg");
	this.shape_3.setTransform(279.75,518.225);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#664E46").s().p("EgndAA2IAAhrMBO7AAAIAABrg");
	this.shape_4.setTransform(276.7,357.55);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#664E46").s().p("EgndAA2IAAhrMBO6AAAIAABrg");
	this.shape_5.setTransform(279.75,193);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#664E46").s().p("EgrOABmIAAjLMBWdAAAIAADLg");
	this.shape_6.setTransform(276.7,706.375);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#664E46").s().p("EgCcA3/MAAAhv9IE5AAMAAABv9g");
	this.shape_7.setTransform(542.05,358.275);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#664E46").s().p("EgCYA3MMAAAhuXIExAAMAAABuXg");
	this.shape_8.setTransform(15.275,363.35);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#664E46").s().p("EgrkABmIAAjLMBXJAAAIAADLg");
	this.shape_9.setTransform(278.875,10.175);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#664E46").ss(13).p("EAAAg0zMAAABpn");
	this.shape_10.setTransform(405.6,357.85);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f().s("#FFFFFF").ss(14).p("EAAAg0yMAAABpl");
	this.shape_11.setTransform(279.3,358.275);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#FFFFFF").ss(14).p("EAAAg0yMAAABpl");
	this.shape_12.setTransform(153.4,358.275);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("EgncAA2IAAhrMBO6AAAIAABrg");
	this.shape_13.setTransform(280.6,518.225);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("EgncAA2IAAhrMBO5AAAIAABrg");
	this.shape_14.setTransform(277.55,357.55);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("EgncAA2IAAhrMBO6AAAIAABrg");
	this.shape_15.setTransform(280.6,193);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("EgrOABmIAAjLMBWdAAAIAADLg");
	this.shape_16.setTransform(277.55,706.375);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("EgCYA3MMAAAhuXIEwAAMAAABuXg");
	this.shape_17.setTransform(542.5,358.25);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("EgCYA3MMAAAhuXIExAAMAAABuXg");
	this.shape_18.setTransform(16.125,363.35);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#F8FFEB").s().p("EgodA2HMAAAhsNMBQ7AAAMAAABsNg");
	this.shape_19.setTransform(283.1,360.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,557.8,716.6);


(lib.Path = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B55C36").s().p("AhHN3QjeADjMhNQjThQiXiYQicibhjj2QAoBQCNBPQCaBWC7AgQDaAlDIg1QDqg+C0i0QDCjCBDnRQAijogFjCII9AAQApHChkGHQhnGRjhDhQiXCYjTBQQjEBKjUAAIgRAAg");
	this.shape.setTransform(111.4836,88.7306);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Path, new cjs.Rectangle(0,0,223,177.5), null);


(lib.personnage_ff_survol = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.ff();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.personnage_ff_survol, new cjs.Rectangle(0,0,650,1063), null);


(lib.ordinateuraicopy = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_5
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#161616").ss(0.3).p("AgdgbIA7A3");
	this.shape.setTransform(604.425,329.375);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#161616").ss(0.3).p("AAZgLIgxAX");
	this.shape_1.setTransform(258.725,331.825);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#161616").ss(0.3).p("AgYgXIAxAv");
	this.shape_2.setTransform(261.175,78.6);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#161616").ss(0.3).p("AgpAjIBThF");
	this.shape_3.setTransform(600.925,78.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// Calque_4
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#4C4C45").s().p("ApLUaQqpgDnkgKQgTt5AUuiQAKnRAOkfQHfglYEALQMDAGKjANQAQCTAGTJQACJlAAJIQsPAYv4AAQkLAAkbgCgAqyzzQl6AHlVAQIkIAPQguAEAFTeQADJvALJvMA1JgAoQAp0kgnq3QgUlcgchUQtig5uNAAQkbAAkfAGg");
	this.shape_4.setTransform(431.3664,203.9321);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	// Calque_6
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#EFE4EF").s().p("Egh9AaZQgMmmgFp+QgJz8Anw9QK6gjN1gRQbrgiOqBaQAZMgARM5QAjZzghCEQoZA/ssAgQnoAUnQAAQw9AAvDhqgAq41LQl6AHlVAQIkIAPQguAEAFTfQADJuALJvMA1JgAoQAp0kgnq3QgUlcgchUQtig5uNAAQkbAAkfAGg");
	this.shape_5.setTransform(431.9655,212.7365);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1));

	// Calque_7
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#CCCCCC").s().p("A3WBOQgYgCgRhLIgMhJMAwWgAGQgGBvgYAhQgIAKgJABIgHgBI3HACIvpABQnsAAgPgBg");
	this.shape_6.setTransform(431.25,393.4571);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

	// Calque_8
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#404037").s().p("AjoB0QkQgHh6ggQgmgKgTgLIgLgKIAEikIVpACIgCC3QgoAbkXAPQi4AKjJAAQhsAAhxgDg");
	this.shape_7.setTransform(431.575,412.2641);

	this.timeline.addTween(cjs.Tween.get(this.shape_7).wait(1));

	// Calque_9
	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#5B5B4F").s().p("AwVCSQnSgsAvh7QAXg6GygvQHDgxI/AAQJgAAGbAyQGtAzACBRQACA/mwA0Qm+A2pBgBQroAAk9gdg");
	this.shape_8.setTransform(431.9058,428.05);

	this.timeline.addTween(cjs.Tween.get(this.shape_8).wait(1));

	// Calque_10
	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#404037").s().p("AwiB7Ql8gogchJQgPgkAHgqIAJghQLQgeLVgPQWrgfAdBHQAeBHgXAmQgIANgLAHIgLAFQhdAxkvAiIkeAYQojAWmiAAQoNAAlDgig");
	this.shape_9.setTransform(431.6655,437.5404);

	this.timeline.addTween(cjs.Tween.get(this.shape_9).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(212.8,33.3,438.40000000000003,419.9);


(lib.ombre_montagne = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#443451").s().p("EiXEAcvIAA9AQMNiLNDieQbNlKEihlICTgrQCzgwCigdQIGheCVB+QBMBABngPQBAgICfgwQCjgmCiAUQDfAbELCHQLZFzHODdQOHGxB/gJQA5gEA8glQAlgYBTg+QC9iDEJgrQEsgwDPhEQCIguFoiKQCdg5GjhFQDygoIUhRQFjg7DJgyQEAhBBUhEQBWhGDIjNIF1l9QHhnmBngBQA6AAByAoQA/AWClBDQFKCHCIANIFmAgQE4AfENAmQMzB1GdC3QGpC8KyiYQD/g5E7hsQCYg1FaiEQDZhSBtgYQBogWA3AWQAmAOA0A9QBEBPAzAoMAAAA0ug");
	this.shape.setTransform(966.925,191.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#443451").s().p("EiXEAeqIAA+8QMNiVNDioQbNlgEihtICTgtQCzgzCigfQIGhlCVCGQBMBFBngPQBAgKCfgyQCjgpCiAVQDfAdELCRQLbGMHODtQOFHMB/gKQA5gEA8goQAlgZBThCQC9iMEJguQEsgzDPhJQCIgxFoiTQCdg9GihJQDugqIXhYQFjg+DKg2QEBhFBUhJQBWhLDIjaIF1mXQHhoHBnAAQA6AAByAqQA/AYClBHQFKCQCIAOIFmAiQE4AhENApQMzB9GdDDQGpDJKyijQD/g8E7h0QCYg4FaiNQDZhYBtgZQBogYA3AXQAmAQA0BAQBEBVAzArMAAAA4Rg");
	this.shape_1.setTransform(966.925,191.375);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#443451").s().p("EiXEAglMAAAgg5QMNidNDizQbNl2EihzICTgwQCzg3CighQIGhrCVCPQBMBJBngQQBAgLCfg1QCjgrCiAWQDfAeELCbQLdGmHPD8QODHnB+gKQA5gFA8gqQAlgaBThHQC9iUEJgyQEsg2DPhOQCIgzFoidQCdhAGhhOQDqgsIZhdQFlhCDKg6QEChJBUhPQBWhPDIjnIF1mxQHhooBnAAQA6AAByAtQA/AZClBMQFKCZCIAOIFmAlQE4AjENAsQMzCEGdDQQGpDVKyitQD/hAE7h7QCYg8FaiWQDZhdBtgbQBogZA3AZQAmAQA0BEQBEBbAzAtMAAAA7zg");
	this.shape_2.setTransform(966.925,191.35);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#443451").s().p("EiXEAihMAAAgi2QMNinNDi+QbNmLEih7ICTgyQCzg6CigjQIGhxCVCXQBMBNBngSQBAgKCfg5QCjgtCiAXQDfAhELCiQLfHBHPELQOBIDB+gLQA5gFA8gtQAlgbBThMQC9idEJgzQEsg6DPhTQCIg2FoimQCdhEGghSQDmguIbhjQFmhHDKg9QEEhNBUhUQBWhUDIj1IF1nKQHhpIBnAAQA6AAByAvQA/AaClBRQFKChCIAQIFmAnQE4AlENAvQMzCMGdDbQGpDiKyi2QD/hEE7iDQCYg/FaifQDZhjBtgcQBogbA3AaQAmASA0BIQBEBgAzAwMAAAA/Vg");
	this.shape_3.setTransform(966.925,191.375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#443451").s().p("EiXEAcvIAA9AQMNiLNDieQbNlKEihlICTgrQCzgwCigdQIGheCVB+QBMBABngPQBAgICfgwQCjgmCiAUQDfAbELCHQLhF2HQDgQN+GrB+gJQA5gEA8glQAlgYBTg+QC9iDEJgrQEsgwDPhEQCIguFoiKQCcg4GfhFQDjgmIdhTQFog6DKgzQEFhBBUhFQBWhGDIjNIF1l9QHhnmBngBQA6AAByAoQA/AWClBDQFKCHCIANIFmAgQE4AfENAmQMzB1GdC3QGpC8KyiYQD/g5E7hsQCYg1FaiEQDZhSBtgYQBogWA3AWQAmAOA0A9QBEBPAzAoMAAAA0ug");
	this.shape_4.setTransform(966.925,191.3504,1,1.2681);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#443451").s().p("EiXEAiyMAAAgjHQMNipNDi+QbNmPEih8ICTgzQCzg6CigjQIGhyCVCYQBMBOBngSQBAgKCfg6QCjgtCiAXQDfAhELCkQLhHFHQEOQN+IFB+gLQA5gFA8gtQAlgcBThMQC9ieEJg0QEsg6DPhTQCIg3FoinQCchFGfhTQDjgtIdhlQFohHDKg9QEFhPBUhUQBWhVDIj3IF1nNQHhpNBnAAQA6AAByAvQA/AbClBRQFKCjCIAQIFmAnQE4AmENAuQMzCOGdDdQGpDjKyi3QD/hFE7iDQCYhAFaigQDZhkBtgdQBogaA3AaQAmASA0BJQBEBgAzAwMAAAA/1g");
	this.shape_5.setTransform(966.925,190.575);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#443451").s().p("EiXEAhIMAAAghcQMNigNDi2QbNl8Eih1ICTgxQCzg3CigiQIGhtCVCRQBMBKBngQQBAgKCfg3QCjgsCiAXQDfAfELCcQLhGvHQECQN+HsB+gKQA5gFA8grQAlgaBThJQC9iXEJgxQEsg3DPhPQCIg1FoifQCchBGfhPQDjgrIdhgQFohEDKg6QEFhLBUhQQBWhRDIjrIF1m4QHhoxBnAAQA6AAByAuQA/AZClBNQFKCbCIAPIFmAmQE4AkENAsQMzCHGdDSQGpDZKyivQD/hCE7h8QCYg9FaiZQDZhfBtgbQBogZA3AZQAmARA0BFQBEBcAzAuMAAAA8yg");
	this.shape_6.setTransform(966.925,189.775);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#443451").s().p("EiXEAfeIAA/xQMNiZNDisQbNlpEihvICTguQCzg1CiggQIGhoCVCKQBMBHBngRQBAgJCfg0QCjgpCiAVQDfAeELCVQLhGZHQD0QN+HUB+gKQA5gEA8gpQAlgaBThEQC9iPEJgvQEsg1DPhLQCIgyFoiXQCcg+GfhLQDjgoIdhcQFohADKg4QEFhGBUhNQBWhNDIjfIF1miQHhoUBnAAQA6AAByAqQA/AZClBJQFKCUCIAOIFmAjQE4AiENArQMzB/GdDIQGpDOKyimQD/g+E7h3QCYg6FaiQQDZhbBtgZQBogZA3AYQAmARA0BBQBEBXAzAsMAAAA5vg");
	this.shape_7.setTransform(966.925,189);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#443451").s().p("EiXEAd0IAA+FQMNiRNDikQbNlWEihpICTgrQCzgzCigeQIGhiCVCCQBMBDBngPQBAgJCfgwQCjgoCiAUQDfAcELCMQLhGFHQDnQN+G7B+gIQA5gFA8gnQAlgYBThAQC9iIEJgtQEsgyDPhHQCIgvFoiQQCcg6GfhHQDjgnIdhWQFog9DKg1QEFhDBUhIQBWhIDIjVIF1mMQHhn4BnAAQA6AAByApQA/AXClBGQFKCKCIAPIFmAhQE4AgENApQMzB5GdC9QGpDDKyieQD/g7E7hwQCYg3FaiJQDZhVBtgYQBogYA3AXQAmAPA0A+QBEBTAzApMAAAA2tg");
	this.shape_8.setTransform(966.925,188.2);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#443451").s().p("EiXEAddIAA9vQMNiONDiiQbNlREihpICTgrQCzgyCigdQIGhiCVCBQBMBDBngPQBAgKCfgvQCjgnCiATQDfAcELCLQLhGAHQDkQN+G2B+gJQA5gEA8gnQAlgXBThAQC9iGEJgtQEsgwDPhHQCIgvFoiNQCcg6GfhGQDjgmIdhWQFog8DKg0QEFhDBUhHQBWhHDIjSIF1mHQHhnzBnAAQA6AAByApQA/AWClBFQFKCKCIAOIFmAhQE4AfENAoQMzB4GdC7QGpDBKyicQD/g6E7hvQCYg3FaiHQDZhVBtgXQBogYA3AXQAmAPA0A+QBEBRAzAqMAAAA2Cg");
	this.shape_9.setTransform(966.925,187.45);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#443451").s().p("EiXEAexIAA/DQMNiWNDioQbNlhEihtICTgtQCzg0CigfQIGhlCVCHQBMBFBngQQBAgJCfgzQCjgoCiAUQDfAdELCRQLhGRHQDvQN+HJB+gJQA5gFA8goQAlgZBThCQC9iNEJguQEsgzDPhJQCIgxFoiUQCcg8GfhKQDjgoIdhZQFog/DKg2QEFhFBUhLQBWhLDIjaIF1mZQHhoIBnAAQA6AAByAqQA/AXClBIQFKCQCIAOIFmAjQE4AhENApQMzB+GdDDQGpDJKyijQD/g8E7h0QCYg5FaiNQDZhZBtgZQBogYA3AYQAmAQA0BAQBEBVAzArMAAAA4cg");
	this.shape_10.setTransform(966.925,187.475);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#443451").s().p("EiXEAgEMAAAggXQMNicNDivQbNlwEihyICTgvQCzg1CigiQIGhoCVCLQBMBJBngQQBAgKCfg1QCjgqCiAVQDfAfELCXQLhGiHQD4QN+HdB+gKQA5gFA8gqQAlgZBThFQC9iTEJgwQEsg1DPhNQCIgyFoibQCcg/GfhMQDjgqIdhdQFohBDKg5QEFhJBUhNQBWhODIjkIF1mpQHhofBnAAQA6AAByArQA/AZClBLQFKCWCIAPQBCAHEkAdQE4AjENAqQMzCDGdDMQGpDSKyiqQD/g/E7h5QCYg7FaiUQDZhcBtgaQBogYA3AXQAmARA0BDQBEBZAzAtMAAAA61g");
	this.shape_11.setTransform(966.925,187.5);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#443451").s().p("EiXEAhYMAAAghsQMNiiNDi3QbNl/Eih2ICTgxQCzg4CigiQIGhtCVCSQBMBLBngRQBAgKCfg3QCjgsCiAWQDfAgELCdQLhGzHQEDQN+HwB+gKQA5gFA8gsQAlgbBThIQC9iYEJgyQEsg4DPhPQCIg1FoihQCchBGfhQQDjgrIdhhQFohEDKg7QEFhLBUhRQBWhRDIjtIF1m7QHho1BnAAQA6AAByAuQA/AZClBOQFKCcCIAPQBCAIEkAeQE4AkENAtQMzCIGdDUQGpDaKyixQD/hBE7h+QCYg+FaiZQDZhgBtgbQBogaA3AZQAmASA0BFQBEBdAzAuMAAAA9Pg");
	this.shape_12.setTransform(966.925,187.525);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#443451").s().p("EiXEAhuMAAAgiCQMNikNDi5QbNmDEih3ICTgyQCzg4CigjQIGhuCVCTQBMBMBngRQBAgKCfg4QCjgsCiAXQDfAfELCfQLhG4HQEFQN+H2B+gLQA5gEA8gsQAlgbBThJQC9ibEJgyQEsg5DPhQQCIg1FoiiQCchCGfhRQDjgsIdhhQFohGDKg7QEFhMBUhSQBWhSDIjvIF1nAQHho7BnAAQA6AAByAuQA/AaClBPQFKCeCIAPQBCAIEkAeQE4AkENAuQMzCJGdDWQGpDdKyiyQD/hDE7h/QCYg+FaibQDZhhBtgcQBogaA3AaQAmARA0BHQBEBdAzAvMAAAA95g");
	this.shape_13.setTransform(966.925,187.025);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#443451").s().p("EiXEAgyMAAAghGQMNieNDi0QbNl4Eih1ICTgvQCzg3CigiQIGhrCVCPQBMBKBngRQBAgKCfg2QCjgrCiAWQDfAfELCbQLhGqHQD/QN+HnB+gKQA5gFA8gqQAlgbBThHQC9iVEJgxQEsg3DPhOQCIg0FoieQCchAGfhOQDjgrIdhfQFohDDKg5QEFhLBUhPQBWhQDIjpIF1mzQHhorBnAAQA6AAByAtQA/AZClBNQFKCZCIAPIFmAlQE4AjENAtQMzCFGdDQQGpDXKyiuQD/hAE7h8QCYg8FaiXQDZheBtgbQBogZA3AYQAmASA0BEQBEBbAzAuMAAAA8Jg");
	this.shape_14.setTransform(966.925,186.475);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#443451").s().p("EiXEAf1MAAAggIQMNibNDiuQbNltEihxICTguQCzg2CiggQIGhoCVCLQBMBHBngQQBAgKCfg0QCjgqCiAWQDfAeELCWQLhGeHQD2QN+HbB+gLQA5gEA8gpQAlgaBThFQC9iREJgwQEsg2DPhMQCIgxFoiZQCcg/GfhLQDjgrIdhbQFohCDKg4QEFhIBUhMQBWhODIjiIF1mnQHhobBnAAQA6AAByAsQA/AZClBKQFKCVCIAOQBCAHEkAdQE4AiENArQMzCCGdDKQGpDQKyioQD/g+E7h5QCYg7FaiSQDZhbBtgaQBogZA3AYQAmARA0BCQBEBYAzAtMAAAA6Zg");
	this.shape_15.setTransform(966.925,185.95);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#443451").s().p("EiXEAe4IAA/LQMNiVNDipQbNljEihuICTgsQCzg0CiggQIGhkCVCHQBMBEBngPQBAgKCfgyQCjgpCiAVQDfAdELCSQLhGRHQDwQN+HLB+gJQA5gEA8goQAlgZBThDQC9iNEJguQEsg0DPhKQCIgwFoiVQCcg9GfhJQDjgpIdhYQFohADKg2QEFhHBUhKQBWhMDIjaIF1mbQHhoLBnAAQA6AAByArQA/AYClBIQFKCRCIANIFmAkQE4AgENAqQMzB+GdDEQGpDKKyikQD/g8E7h0QCYg6FaiOQDZhZBtgZQBogXA3AXQAmAQA0BBQBEBVAzArMAAAA4qg");
	this.shape_16.setTransform(966.925,185.4);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#443451").s().p("EiXEAd8IAA+OQMNiRNDikQbNlXEihrICTgrQCzgyCigfQIGhiCVCDQBMBDBngPQBAgKCfgwQCjgoCiAUQDfAcELCOQLhGFHQDoQN+G+B+gKQA5gEA8gnQAlgYBThBQC9iIEJgtQEsgyDPhIQCIgvFoiQQCcg7GfhHQDjgnIdhWQFog+DKg0QEFhEBUhJQBWhJDIjUIF1mNQHhn7BnAAQA6AAByApQA/AXClBGQFKCMCIANIFmAiQE4AgENApQMzB5GdC/QGpDDKyieQD/g7E7hxQCYg3FaiKQDZhWBtgYQBogXA3AWQAmAQA0A/QBEBSAzAqMAAAA27g");
	this.shape_17.setTransform(966.925,184.875);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#443451").s().p("EiXEAfPIAA/hQMNiYNDisQbNlmEihuICTguQCzg0CighQIGhlCVCIQBMBGBngQQBAgJCfgzQCjgqCiAVQDfAeELCTQLhGXHQDyQN+HQB+gJQA5gEA8gpQAlgZBThEQC9iPEJgvQEsg0DPhKQCIgyFoiWQCcg9GfhKQDjgpIdhaQFohADKg3QEFhHBUhLQBWhNDIjdIF1mfQHhoRBnAAQA6AAByArQA/AYClBJQFKCSCIAOQBCAHEkAcQE4AiENAqQMzB/GdDHQGpDMKyilQD/g+E7h2QCYg5FaiQQDZhaBtgZQBogYA3AXQAmARA0BBQBEBXAzArMAAAA5Ug");
	this.shape_18.setTransform(966.925,184.1);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#443451").s().p("EiXEAgiMAAAgg1QMNieNDizQbNl1EihzICTgwQCzg2CigiQIGhqCVCOQBMBJBngQQBAgKCfg1QCjgsCiAXQDfAeELCaQLhGnHQD8QN+HlB+gLQA5gEA8gqQAlgbBThGQC9iVEJgwQEsg3DPhNQCIg0FoicQCchAGfhOQDjgqIdheQFohDDKg5QEFhKBUhOQBWhQDIjnIF1mwQHhonBnAAQA6AAByAtQA/AZClBMQFKCYCIAPQBCAIEkAdQE4AjENAsQMzCEGdDPQGpDUKyirQD/hBE7h6QCYg9FaiVQDZhdBtgbQBogZA3AYQAmASA0BDQBEBaAzAuMAAAA7tg");
	this.shape_19.setTransform(966.925,183.325);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#443451").s().p("EiXEAh2MAAAgiKQMNikNDi6QbNmEEih4ICTgyQCzg4CigjQIGhvCVCUQBMBMBngRQBAgLCfg3QCjgtCiAXQDfAgELCgQLhG4HQEHQN+H3B+gKQA5gFA8gsQAlgbBThKQC9iaEJgzQEsg5DPhQQCIg2FoiiQCchDGfhQQDjgsIdhiQFohGDKg7QEFhNBUhSQBWhSDIjwIF1nBQHho9BnAAQA6AAByAuQA/AaClBPQFKCeCIAQIFmAmQE4AkENAuQMzCKGdDWQGpDeKyizQD/hDE7iAQCYg+FaibQDZhiBtgbQBogaA3AZQAmASA0BHQBEBdAzAvMAAAA+Gg");
	this.shape_20.setTransform(966.925,182.575);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#443451").s().p("EiXEAjJMAAAgjeQMNirNDjAQbNmTEih9ICTg0QCzg6CigkQIGhzCVCZQBMBPBngRQBAgLCfg6QCjguCiAYQDfAhELCmQLhHJHQEQQN+ILB+gLQA5gEA8gvQAlgcBThMQC9igEJg1QEsg7DPhUQCIg3FoipQCchFGfhUQDjguIdhlQFohIDKg+QEFhPBUhVQBWhWDIj6IF1nSQHhpTBnAAQA6AAByAwQA/AbClBSQFKClCIAPIFmAoQE4AmENAwQMzCOGdDgQGpDlKyi6QD/hFE7iFQCYhAFaihQDZhlBtgeQBogaA3AaQAmATA0BJQBEBhAzAxMAAABAfg");
	this.shape_21.setTransform(966.925,181.8);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#443451").s().p("EiXEAkcMAAAgkyQMNixNDjIQbNmhEiiCICTg1QCzg9CiglQIGh4CVCgQBMBRBngSQBAgLCfg8QCjgwCiAZQDfAiELCsQLhHaHQEbQN+IeB+gLQA5gFA8gwQAlgdBThPQC9imEJg3QEsg9DPhXQCIg6FoivQCchHGfhXQDjgwIdhpQFohLDKhAQEFhSBUhYQBWhZDIkDIF1nkQHhppBnAAQA6AAByAyQA/AcClBVQFKCrCIAQQBCAJEkAgQE4AoENAxQMzCUGdDnQGpDvKyjBQD/hIE7iJQCYhDFaioQDZhoBtgeQBogcA3AbQAmATA0BMQBEBlAzAzMAAABC4g");
	this.shape_22.setTransform(966.925,181.025);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#443451").s().p("EiXEAjvMAAAgkEQMNitNDjFQbNmZEih/ICTg1QCzg7CigkQIGh2CVCcQBMBQBngRQBAgMCfg6QCjgwCiAZQDfAiELCoQLhHRHQEWQN+ITB+gLQA5gFA8guQAlgeBThNQC9iiEJg2QEsg8DPhVQCIg5FoisQCchGGfhVQDjguIdhoQFohJDKg/QEFhRBUhWQBWhXDIj+IF1nbQHhpdBnAAQA6ABByAwQA/AcClBUQFKCmCIARIFmAoQE4AnENAwQMzCSGdDiQGpDqKyi9QD/hGE7iHQCYhCFailQDZhmBtgdQBogbA3AbQAmASA0BLQBEBiAzAyMAAABBlg");
	this.shape_23.setTransform(966.925,179.45);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#443451").s().p("EiXEAjBMAAAgjWQMNiqNDjAQbNmSEih8ICTgzQCzg6CigkQIGhzCVCZQBMBOBngRQBAgLCfg6QCjguCiAYQDfAhELClQLhHIHQEQQN+IJB+gLQA5gFA8gtQAlgdBThMQC9ifEJg0QEsg7DPhUQCIg4FoinQCchFGfhUQDjguIdhlQFohIDKg9QEFhQBUhUQBWhVDIj5IF1nRQHhpRBnAAQA6AAByAwQA/AbClBRQFKClCIAPQBCAIEkAgQE4AmENAuQMzCPGdDfQGpDkKyi4QD/hFE7iFQCYhAFaihQDZhlBtgcQBogbA3AaQAmATA0BIQBEBhAzAxMAAABARg");
	this.shape_24.setTransform(966.925,177.9);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#443451").s().p("EiXEAiUMAAAgioQMNinNDi9QbNmIEih6ICTgzQCzg5CigjQIGhxCVCWQBMBOBngSQBAgKCfg5QCjgtCiAXQDfAgELCjQLhG9HQELQN+H/B+gLQA5gEA8gtQAlgcBThKQC9idEJg0QEsg5DPhRQCIg3FoilQCchEGfhRQDjgtIdhjQFohGDKg9QEFhNBUhTQBWhUDIj0IF1nHQHhpFBnAAQA6AAByAvQA/AbClBPQFKChCIAQQBCAHEkAfQE4AmENAtQMzCMGdDaQGpDhKyi2QD/hDE7iCQCYhAFaidQDZhjBtgcQBogaA3AaQAmASA0BHQBEBfAzAwMAAAA++g");
	this.shape_25.setTransform(966.925,176.35);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#443451").s().p("EiXEAhmMAAAgh7QMNijNDi3QbNmCEih3ICTgyQCzg4CigiQIGhtCVCSQBMBLBngQQBAgLCfg3QCjgtCiAXQDfAgELCeQLhG1HQEGQN+H0B+gLQA5gFA8grQAlgcBThIQC9iaEJgyQEsg4DPhQQCIg1FoiiQCchCGfhQQDjgsIdhhQFohFDKg7QEFhMBUhSQBWhRDIjuIF1m/QHho5BnAAQA6ABByAtQA/AaClBPQFKCdCIAPQBCAIEkAeQE4AkENAtQMzCJGdDVQGpDcKyixQD/hDE7h+QCYg+FaibQDZhgBtgcQBogZA3AYQAmATA0BFQBEBdAzAwMAAAA9pg");
	this.shape_26.setTransform(966.925,174.8);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#443451").s().p("EiXEAg5MAAAghNQMNifNDi1QbNl5Eih1ICTgwQCzg3CighQIGhsCVCQQBMBKBngRQBAgKCfg2QCjgsCiAXQDfAfELCbQLhGsHQD/QN+HpB+gKQA5gEA8grQAlgbBThHQC9iWEJgxQEsg3DPhPQCIg0FoieQCchBGfhOQDjgrIdhfQFohDDKg6QEFhLBUhPQBWhQDIjqIF1m0QHhotBnAAQA6AAByAtQA/AZClBNQFKCaCIAPIFmAlQE4AjENAsQMzCGGdDRQGpDXKyiuQD/hAE7h8QCYg9FaiXQDZhfBtgbQBogZA3AZQAmARA0BFQBEBbAzAuMAAAA8Wg");
	this.shape_27.setTransform(966.925,173.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4,p:{scaleY:1.2681,y:191.3504}}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_4,p:{scaleY:0.9798,y:187.4372}}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_4,p:{scaleY:1.2066,y:187.5395}}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_27}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-61.6,1933.9,495.6);


(lib.montagnes = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#443451").s().p("EiXEAcvIAA9AQMNiLNDieQbNlKEihlICTgrQCzgwCigdQIGheCVB+QBMBABngPQBAgICfgwQCjgmCiAUQDfAbELCHQNFGqH4DuQL8FoB0gIQA5gEA8glQAlgYBTg+QC9iDEJgrQEsgwDPhEQCIguFoiKQCRg1Flg8IKvhsQGshDDhg1QE2hHBehNQBWhGDIjNIF1l9QHhnmBngBQA6AAByAoQA/AWClBDQFKCHCIANIFmAgQE4AfENAmQMzB1GdC3QGpC8KyiYQD/g5E7hsQCYg1FaiEQDZhSBtgYQBogWA3AWQAmAOA0A9QBEBPAzAoMAAAA0ug");
	this.shape.setTransform(966.925,191.35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1933.9,382.7);


(lib.Interpoler14 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5DFAA").s().p("Ai2IuQhxgnhWhPQhwhmgxiMQgjhgABhmQAAhgAehcQAnh0BShbIABAAIAAAAQATgWAYgWQA0guA9giQArgXArgPQBggjBmAAQBiAABbAgQAxAQAuAZQA8AhAxAsQAbAXAUAYIAAAAIABAAQBRBbAnB0IuRAAQguBWABBiQAABsA3BeQA1BaBbA0QBcA1BqAAQBlAABYgxQBggzA5hfIDZAAQgzCQhzBlQhaBQhyAnQhcAfhhAAQhoAAhegjg");
	this.shape.setTransform(0.0375,0.0078,0.5156,0.5156);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-29.7,-30.5,59.5,61.1);


(lib.Interpoler13 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5DFAA").s().p("Ai2IuQhxgnhWhPQhwhmgxiMQgjhgABhmQAAhgAehcQAnh0BShbIABAAIAAAAQATgWAYgWQA0guA9giQArgXArgPQBggjBmAAQBiAABbAgQAxAQAuAZQA8AhAxAsQAbAXAUAYIAAAAIABAAQBRBbAnB0IuRAAQguBWABBiQAABsA3BeQA1BaBbA0QBcA1BqAAQBlAABYgxQBggzA5hfIDZAAQgzCQhzBlQhaBQhyAnQhcAfhhAAQhoAAhegjg");
	this.shape.setTransform(0.0375,0.0078,0.5156,0.5156);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-29.7,-30.5,59.5,61.1);


(lib.Interpoler12 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5DFAA").s().p("ACWEzIAAlSQgGgWgRgSQgQgRgXgIQgLgEgOgCIAAAAIgLgBIgKABIAAAAQgugCgtgQQgYgIgXgNQgegRgagXIAAHoIhnAAIAAplICEAAQAMAVAQAQQAVAVAZAPQAnAXAuAEIAQgBIARABIAYADQAeAGAbAPQAeAQAXAZQASATANAaQARAeAFAiIAAFTg");
	this.shape.setTransform(0,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-25.5,-30.7,51.1,61.5);


(lib.Interpoler11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5DFAA").s().p("ACWEzIAAlSQgGgWgRgSQgQgRgXgIQgKgEgOgCIgBAAIgLgBIgKABIAAAAQgugCgtgQQgYgIgXgNQgegRgZgXIAAHoIhoAAIAAplICEAAQAMAVAQAQQAVAVAZAPQAoAXAtAEIAQgBIARABIAYADQAeAGAbAPQAeAQAXAZQASATAOAaQAQAeAFAiIAAFTg");
	this.shape.setTransform(0,-0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-25.5,-30.7,51.1,61.4);


(lib.Interpoler10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5DFAA").s().p("AgMDHQhNgFg1g3Qg2g4gChNIAAgKQAChRA6g5QA6g4BQAAQBCAAA1AoQA0AmATA+QAJAcAAAeQAAAggJAcQgSA6gwAmQgxAng+AEg");
	this.shape.setTransform(-9.3309,-30.675,0.5156,0.5156);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B5DFAA").s().p("AjDDvIAAnUQAdgRAjgGQAKgCAMgBIABAAIAQgBIAAGaQA0AAAtgZQAxgbAegyIBwAAQgaBLg9A2QguAog6AUQguAQgzAAQg1AAgygSg");
	this.shape_1.setTransform(0,15.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-19.6,-40.9,39.2,81.9);


(lib.Interpoler9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5DFAA").s().p("AgMDHQhNgFg1g3Qg2g4gChNIAAgKQAChRA6g5QA6g4BQAAQBCAAA1AoQA0AmATA+QAJAcAAAeQAAAggJAcQgSA6gwAmQgxAng+AEg");
	this.shape.setTransform(-9.3309,-30.675,0.5156,0.5156);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B5DFAA").s().p("AjDDvIAAnUQAdgRAjgGQAKgCAMgBIABAAIAQgBIAAGaQA0AAAtgZQAxgbAegyIBwAAQgaBLg9A2QguAog6AUQguAQgzAAQg1AAgygSg");
	this.shape_1.setTransform(0,15.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-19.6,-40.9,39.2,81.9);


(lib.Interpoler8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5DFAA").s().p("AjEHsIAAvXQAygRA1gBIAAOVQA0AAAtgZQAygbAcgxIBzAAQgbBMg9A0QgvAog6ATQguAPgzAAQg1ABgygSg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-19.7,-50.9,39.4,101.9);


(lib.Interpoler7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5DFAA").s().p("AjEHsIAAvXQAygRA1gBIAAOVQA0AAAtgZQAygbAcgxIBzAAQgbBMg9A0QgvAog6ATQguAPgzAAQg1ABgygSg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-19.7,-50.9,39.4,101.9);


(lib.Interpoler6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5DFAA").s().p("AheEgQg6gVgsgpQg6g0gahIQgRgyAAg0QAAgxAQgwQAUg8AqguIABAAIgBgBIAXgWQAZgXAhgSQAWgMAWgIQAzgSAzAAQAzAAAvAQQAZAJAYANQAeARAaAWIAYAYIgBABIABAAQArAvAUA7InXAAQgXAsAAAzQAAA3AcAxQAcAuAuAbQAwAbA2AAQA0AAAugZQAxgaAdgxIBwAAQgaBJg7A2QguApg7AUQgwAQgyAAQg1AAgxgSg");
	this.shape.setTransform(0.025,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-29.7,-30.5,59.5,61.1);


(lib.Interpoler5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5DFAA").s().p("AheEgQg6gVgsgpQg6g0gahIQgRgyAAg0QAAgxAQgwQAUg8AqguIABAAIgBgBIAXgWQAZgXAhgSQAWgMAWgIQAzgSAzAAQAzAAAvAQQAZAJAYANQAeARAaAWIAYAYIgBABIABAAQArAvAUA7InXAAQgXAsAAAzQAAA3AcAxQAcAuAuAbQAwAbA2AAQA0AAAugZQAxgaAdgxIBwAAQgaBJg7A2QguApg7AUQgwAQgyAAQg1AAgxgSg");
	this.shape.setTransform(0.025,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-29.7,-30.5,59.5,61.1);


(lib.Interpoler4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5DFAA").s().p("AiAD2Qg3gwgLhIIAAl2QA5ghBCgNICYAAQA7ALA3AeIAAGAQgNBFg1AuQg2AvhHACIgEAAQhIAAg4gxg");
	this.shape.setTransform(-0.2185,-4.9999,0.5155,0.5155);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B5DFAA").s().p("AgZC/IgWgkIgNgTQgPgTgMgNIgwgsIgBAAIAAgBIgBAAIgigXIAAAAIgQgKIAAjYQA0ASAwAbQA3AeAuArQAfAbAWAZIAEAGQBQBaAlBzg");
	this.shape_1.setTransform(19.5056,-19.4469,0.5153,0.5153);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B5DFAA").s().p("AhRGIIAAqTIgDgQIgEgTIgIgeIAAgBIgag6IDWAAQAfBegBBgIAAJRg");
	this.shape_2.setTransform(24.4786,10.6101,0.5153,0.5153);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#B5DFAA").s().p("AgSBTQgWgFgWgBIAAAAQgQgBgQgBIAAjGIAWAAIAUABIAnAFQAcAEAXAFIA5AQIAADYQg2geg7gLg");
	this.shape_3.setTransform(4.883,-24.4971,0.5153,0.5153);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#B5DFAA").s().p("AhihbIAcgKQAegJAfgFIAsgHIBBgDIAADGIggACIgBAAQgVABgXAFQhBAMg4Aig");
	this.shape_4.setTransform(-5.1532,-24.3683,0.5153,0.5153);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#B5DFAA").s().p("AhiibQBZhQBtgnIAADbQhbA0g0BaQg0BXgDBlg");
	this.shape_5.setTransform(-15.4084,-14.9506,0.5153,0.5153);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#B5DFAA").s().p("AhjIKIAApRQAAiEA2h3QAzhzBehUIAAQTg");
	this.shape_6.setTransform(-25.6764,3.9107,0.5153,0.5153);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#B5DFAA").s().p("AhLAEQAWgEAWgBIAAAAIAfgCQAQAAAQACIAAAAQAWABAWAEg");
	this.shape_7.setTransform(0.0251,-20.3937,0.5155,0.5155);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-30.8,-30.9,61.6,61.7);


(lib.Interpoler3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5DFAA").s().p("AAACxQglAAgcgZQgcgZgHglIAAjBQAdgRAjgGQAYhjA2BjQAeAFAcAQIAADFQgGAkgbAYQgcAYglABg");
	this.shape.setTransform(-0.2,-7.4575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B5DFAA").s().p("AgZC/IgWgkIgNgTQgPgTgMgNIgYgXIgYgVIgBAAIAAgBIgBAAIgNgKIgVgNIAAAAIgQgKIAAjYQA0ASAwAbQA3AeAuArQAfAbAWAZIAEAGQBQBaAlBzg");
	this.shape_1.setTransform(19.5475,-19.4286,0.5155,0.5155);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#B5DFAA").s().p("AhRGIIAAqTIgDgQIgEgTIgIgeIAAgBIgag6IDWAAQAfBegBBgIAAJRg");
	this.shape_2.setTransform(24.5222,10.639,0.5155,0.5155);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#B5DFAA").s().p("AgJArQgLgDgLAAIgBAAIgQgBIAAhmIALAAIALABIAUACQAOACALADIAeAIIAABvQgcgQgegFg");
	this.shape_3.setTransform(4.925,-24.475);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#B5DFAA").s().p("AgyguIAOgGIAggHIA3gFIAABlIgQABIAAAAQgLABgMADQghAGgdARg");
	this.shape_4.setTransform(-5.125,-24.35);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#B5DFAA").s().p("AhiibQBZhQBtgnIAADbQhbA0g0BaQg0BXgDBlg");
	this.shape_5.setTransform(-15.3789,-14.9307,0.5155,0.5155);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#B5DFAA").s().p("AhjIKIAApRQAAiEA2h3QAzhzBehUIAAQTg");
	this.shape_6.setTransform(-25.6506,3.9372,0.5155,0.5155);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#582E82").s().p("AhLAEQAWgEAWgBIAAAAIAfgCQAQAAAQACIAAAAQAWABAWAEg");
	this.shape_7.setTransform(0.0368,-20.3877,0.5156,0.5156);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-30.8,-30.8,61.7,61.7);


(lib.Interpoler2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5DFAA").s().p("AAGH8QgygBgxgRQg7gWgugrQg2g0gZhFQgRgxAAg1QAAg0AQgvQATg4AngtIACgCIgDAAQgqgtgTg6QgQgwgBgyQABg2ASg0QAWg5AqgtIASgSQAugqA7gUQAxgRAygBIACAAQAzAAAwAQQA6AUAvAoIAWAWQAqAtAWA5IhyAAQgcgwgxgcQgvgag2AAQg0AAgvAaQgxAcgdAwQgbAwAAA3QAAA2AaAvQANAWASATQAVAWAbAPQAhATAoAGIgMAAQghAHgcAQQgdAQgWAYQgRATgMAVQgZAuAAA1QAAA3AbAvQAcAxAyAcQAvAaA0AAQA2AAAvgaQAxgbAdgyIBzAAQgcBMg8A1QgvAog6AUQgvAPgxAAg");
	this.shape.setTransform(0,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-29.9,-50.7,59.9,101.5);


(lib.Interpoler1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#B5DFAA").s().p("AAGH8QgzgBgwgRQg8gWgtgrQg2g0gZhFQgRgxAAg1QAAg0AQgvQAUg4AmgtIABgCIgCAAQgqgtgUg6QgPgwgBgyQABg2ASg0QAWg5AqgtIASgSQAugqA7gUQAwgRAzgBIACAAQAzAAAwAQQA7AUAtAoIAYAWQAqAtAVA5IhyAAQgcgwgxgcQgvgag2AAQg1AAguAaQgxAcgdAwQgbAwAAA3QAAA2AaAvQANAWASATQAVAWAbAPQAhATAnAGIgLAAQggAHgdAQQgdAQgWAYQgRATgMAVQgZAuAAA1QAAA3AbAvQAcAxAyAcQAvAaA0AAQA2AAAvgaQAxgbAcgyIB0AAQgbBMg+A1QguAog6AUQgvAPgxAAg");
	this.shape.setTransform(0,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-29.9,-50.7,59.9,101.5);


(lib.ClipGroup = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		/* Arrêter la lecture à partir de cette image
		Le scénario arrête/met en pause la lecture à partir de cette image lorsque vous insérez ce code.
		Vous pouvez également utiliser ce code pour arrêter/mettre en pause le scénario des clips.
		*/
		
		this.stop();
	}
	this.frame_29 = function() {
		/* Arrêter la lecture à partir de cette image
		Le scénario arrête/met en pause la lecture à partir de cette image lorsque vous insérez ce code.
		Vous pouvez également utiliser ce code pour arrêter/mettre en pause le scénario des clips.
		*/
		
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(29).call(this.frame_29).wait(1));

	// Calque_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AsiPtIAA/ZIZEAAIAAfZg");
	var mask_graphics_29 = new cjs.Graphics().p("AsiPtIAA/ZIZEAAIAAfZg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:80.25,y:100.475}).wait(29).to({graphics:mask_graphics_29,x:80.25,y:100.475}).wait(1));

	// Calque_3
	this.instance = new lib.Image();
	this.instance.setTransform(0,0,0.4012,0.402);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(30));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,160.5,201);


(lib.fenetreaicopy4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// fenetre_ai
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#232323","#2A2A2A","#434344","#525254","#575759","#5E5E5F","#707071","#8E8E8E","#9E9E9E"],[0,0.016,0.075,0.129,0.173,0.325,0.541,0.792,0.906],0,198.8,0,-112.6).s().p("A4MfpMAAAg/RMAwZAAAMAAAA/Rg");
	this.shape.setTransform(154.9,202.475);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,309.8,405);


(lib.fenetreaicopy3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// fenetre_ai
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#09005F","#0E0565","#1B1276","#231A80","#261C83","#00203F"],[0,0.012,0.063,0.118,0.184,0.906],0,199.5,0,-112.9).s().p("A4ZfvMAAAg/dMAwzAAAMAAAA/dg");
	this.shape.setTransform(156.225,203.125);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,312.5,406.3);


(lib.fenetreaicopy2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// fenetre_ai
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#DFF9FF","#DFECFF","#DFE7FF","#D8E5FF","#C6DFFF","#A8D5FF","#9FD2FF"],[0,0.09,0.173,0.337,0.569,0.835,0.906],0,199.8,0,-113.1).s().p("A4CfyMAAAg/kMAwFAAAMAAAA/kg");
	this.shape.setTransform(153.9,203.45);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,307.8,406.9);


(lib.fenetreaicopy = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// fenetre_ai
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFB8FF","#FDB8F8","#F3BBCA","#EABDA6","#E4BF8C","#E0C07C","#DFC077","#E1BF72","#E6BB65","#EEB54E","#F9AC2F","#FFA81F"],[0,0.02,0.141,0.263,0.373,0.475,0.553,0.639,0.741,0.843,0.953,1],0,200,0,-113.3).s().p("A4Sf1MAAAg/pMAwkAAAMAAAA/pg");
	this.shape.setTransform(155.45,203.675);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,310.9,407.4);


(lib.Group = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F2986B").s().p("AgfAAQAAggAfAAQAgAAAAAgQAAAhggAAQgfAAAAghg");
	this.shape.setTransform(51.8,3.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F2986B").s().p("AgfAAQAAggAfAAQAgAAAAAgQAAAhggAAQgfAAAAghg");
	this.shape_1.setTransform(38.25,10.05);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F2986B").s().p("AgfAAQAAggAfAAQAgAAAAAgQAAAhggAAQgfAAAAghg");
	this.shape_2.setTransform(43.6746,27.7);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F2986B").s().p("AgfAAQAAggAfAAQAgAAAAAgQAAAhggAAQgfAAAAghg");
	this.shape_3.setTransform(26.7,37.95);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#F2986B").s().p("AgfAAQAAggAfAAQAgAAAAAgQAAAhggAAQgfAAAAghg");
	this.shape_4.setTransform(7.8246,28.375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F2986B").s().p("AgfAAQAAggAfAAQAgAAAAAgQAAAhggAAQgfAAAAghg");
	this.shape_5.setTransform(28.65,22.175);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F2986B").s().p("AgfAAQAAggAfAAQAgAAAAAgQAAAhggAAQgfAAAAghg");
	this.shape_6.setTransform(15.85,6);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F2986B").s().p("AgfAAQAAggAfAAQAgAAAAAgQAAAhggAAQgfAAAAghg");
	this.shape_7.setTransform(3.1746,12.675);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group, new cjs.Rectangle(0,0,55,41.3), null);


(lib.Ellipse_7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#92BF6F").s().p("AgCAaQgDgBgCgHQgBgIABgKQABgLAEgHQACgIADABQADABACAHQABAIgBAKQgBAKgEAIQgDAHgCAAIAAAAg");
	this.shape.setTransform(0.875,2.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Ellipse_7, new cjs.Rectangle(0,0,1.7,5.2), null);


(lib.Ellipse_6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#92BF6F").s().p("AgOAVQgDgCADgIQACgHAHgIQAFgJAHgEQAGgFADACQACACgCAHQgDAIgGAIQgNARgGAAIgCgBg");
	this.shape.setTransform(1.6875,2.1695);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Ellipse_6, new cjs.Rectangle(0,0,3.4,4.4), null);


(lib.Ellipse_5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#92BF6F").s().p("AgHAZQgCAAAAgJQAAgIADgJQADgKADgHQAFgHACABQAGACgHAYQgGAXgGAAIgBAAg");
	this.shape.setTransform(0.9635,2.5275);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Ellipse_5, new cjs.Rectangle(0,0,2,5.1), null);


(lib.Ellipse_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#92BF6F").s().p("AgEAhQgHgNgDgRQgEgSADgOQACgNAGgBQAHgCAFANQAHALADATQADASgCAOQgCANgHABIAAABQgGAAgFgMg");
	this.shape.setTransform(1.7047,4.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Ellipse_4, new cjs.Rectangle(0,0.1,3.4,8.9), null);


(lib.Ellipse_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#92BF6F").s().p("Ag0AWQgDgIANgNQANgKAWgKQAUgJASgBQASAAADAIQAEAIgNAMQgNAMgWAIQgVAKgSABIgDAAQgOAAgEgIg");
	this.shape.setTransform(5.3512,2.95);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Ellipse_3, new cjs.Rectangle(0.1,0,10.6,5.9), null);


(lib.Ellipse_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#92BF6F").s().p("AgCAlQgKgLgHgTQgGgRAAgQQABgPAJgDQAIgDAKALQAKALAHATQAGARAAAQQgBAPgJADIgEAAQgHAAgHgIg");
	this.shape.setTransform(2.55,4.525);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Ellipse_2, new cjs.Rectangle(0,0,5.1,9.1), null);


(lib.Ellipse_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#92BF6F").s().p("AgTAaQgHgFABgLQABgLAIgLQAIgLAKgEQALgEAHAFQAHAFgBAMQgBAKgIALQgIALgKAFQgEACgEAAQgGAAgEgEg");
	this.shape.setTransform(2.625,2.9622);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Ellipse_1, new cjs.Rectangle(0,0,5.3,5.9), null);


(lib.Ellipse_0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#92BF6F").s().p("AgWArQgHgEABgPQABgQAKgQQAJgSALgKQAMgKAIAEQAHAEgBAQQgBAPgKARQgJARgLAKQgJAHgGAAIgFgBg");
	this.shape.setTransform(2.925,4.3771);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Ellipse_0, new cjs.Rectangle(0.1,0,5.7,8.8), null);


(lib.Ellipse = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#92BF6F").s().p("AgNAiQgHgOAAgUQAAgTAHgOQAFgPAIAAQAIAAAHAPQAFAOABATQgBAUgFAOQgHAPgIAAQgIAAgFgPg");
	this.shape.setTransform(2.05,4.85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Ellipse, new cjs.Rectangle(0,0,4.1,9.7), null);


(lib.etoile5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgXBWQgFgagCgkQgfgBgYgGQgkgGAAgLQAAgJAkgHQAYgGAfgBQACgjAFgbQAIgkAKAAQAJAAAIAkQAFAaABAkQAnAAAdAHQAkAHAAAJQAAALgkAGQgdAHgnAAQgBAkgFAaQgIAkgJAAQgKAAgIgkg");
	this.shape.setTransform(38.25,38.25);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgZBfQgHgdgBgnQgigCgbgFQgogJAAgLQAAgKAogJQAbgFAigBQABgoAHgdQAHgoANAAQAJAAAJAoQAGAdABAnQArABAgAGQAoAJAAAKQAAALgoAJQggAGgrABQgBAngGAdQgJAogJAAQgNAAgHgog");
	this.shape_1.setTransform(38.25,38.25);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgcBoQgHgggBgqQgmgCgdgHQgsgIAAgNQAAgLAsgKQAdgFAmgCQABgrAHggQAJgsANAAQALAAAJAsQAGAgACAqQAvACAjAGQAsAKAAALQAAANgsAIQgjAIgvABQgCAqgGAgQgJAsgLAAQgNAAgJgsg");
	this.shape_2.setTransform(38.25,38.25);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgfBxQgHgigBgvQgqgDgfgGQgwgKAAgNQAAgNAwgJQAfgHAqgCQABgvAHgiQAKgwAOAAQAMAAAKAwQAHAiACAvQAzABAmAIQAwAJAAANQAAANgwAKQgmAIgzABQgCAvgHAiQgKAwgMAAQgOAAgKgwg");
	this.shape_3.setTransform(38.25,38.25);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AghB6QgIgmgBgyQgugCgigHQgzgKAAgPQAAgNAzgLQAigHAugCQABgzAIgmQALgzAOAAQANAAALAzQAIAmABAyQA4ACApAIQA0ALAAANQAAAPg0AKQgpAIg4ACQgBAygIAlQgLA0gNAAQgOAAgLg0g");
	this.shape_4.setTransform(38.25,38.25);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgkCEQgIgpgCg1QgwgEglgHQg3gLAAgQQAAgOA3gMQAlgIAwgCQACg2AIgpQALg3AQAAQAPAAALA3QAJAoACA2QA7ACAtAJQA3AMAAAOQAAAQg3ALQgtAJg7ACQgCA1gJApQgLA3gPAAQgQAAgLg3g");
	this.shape_5.setTransform(38.25,38.25);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgnCNQgJgsgBg5QgzgDgogIQg7gMAAgRQAAgQA7gMQAogIAzgDQABg5AJgsQANg7ARAAQAQAAAMA7QAIArADA6QBAABAvAKQA7AMAAAQQAAARg7AMQgvAJhAACQgDA5gIAsQgMA7gQAAQgRAAgNg7g");
	this.shape_6.setTransform(38.25,38.25);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgpCWQgJgvgCg9Qg3gDgqgIQg/gNAAgSQAAgRA/gNQAqgIA3gDQACg+AJguQANg/ASAAQARAAANA/QAJAuACA9QBEACAzAKQA/ANAAARQAAASg/ANQgzAKhEACQgCA9gJAuQgNA/gRAAQgSAAgNg/g");
	this.shape_7.setTransform(38.25,38.25);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgrCfQgKgxgDhBQg6gDgtgKQhCgNAAgTQAAgSBCgNQAtgKA6gDQADhBAKgyQAOhCASAAQATAAANBCQAKAyACBAQBJADA1ALQBDANAAASQAAAThDANQg1ALhJADQgCBAgKAxQgNBDgTAAQgSAAgOhDg");
	this.shape_8.setTransform(38.25,38.25);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AguCoQgLg0gChEQg9gEgwgKQhGgOAAgUQAAgTBGgOQAwgLA9gDQAChFALg0QAPhGATAAQAUAAAOBGQAKA0ADBEQBNADA4AMQBHAOAAATQAAAUhHAOQg4AMhNACQgDBEgKA0QgOBHgUAAQgTAAgPhHg");
	this.shape_9.setTransform(38.25,38.25);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgxCyQgLg3gDhJQhAgEgygKQhKgOAAgWQAAgUBKgQQAygJBAgEQADhJALg3QAQhKAVAAQAUAAAPBKQALA3AEBIQBQADA8ALQBKAQAAAUQAAAWhKAOQg8AMhQADQgEBIgLA3QgPBKgUAAQgVAAgQhKg");
	this.shape_10.setTransform(38.25,38.25);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgzC8QgMg7gChMQhEgEg1gLQhOgPAAgXQAAgVBOgQQA1gLBEgDQAChNAMg6QAQhOAXAAQAVAAAQBOQAMA6ACBMQBWACA/ANQBNAQAAAVQAAAXhNAPQg/ANhWADQgCBLgMA7QgQBNgVAAQgXAAgQhNg");
	this.shape_11.setTransform(38.2,38.2);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("Ag1DFQgNg+gDhQQhGgDg4gMQhSgQAAgYQAAgWBSgRQA4gLBGgDQADhRANg9QARhSAXAAQAXAAAQBSQAMA8AEBQQBYACBDAOQBRARAAAWQAAAYhRAQQhDAOhYACQgEBQgMA9QgQBRgXAAQgXAAgRhRg");
	this.shape_12.setTransform(38.2,38.2);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("Ag3DOQgOhAgDhUQhLgEg6gMQhVgRAAgZQAAgXBVgSQA6gMBLgDQADhVAOhAQARhVAYAAQAYAAASBVQAMBAAEBTQBdADBFAOQBVASAAAXQAAAZhVARQhFAOhdADQgEBTgMBAQgSBVgYAAQgYAAgRhVg");
	this.shape_13.setTransform(38.2,38.2);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("Ag6DXQgOhDgDhXQhOgFg9gMQhZgSAAgaQAAgYBZgTQA9gMBOgEQADhYAOhDQAShZAZAAQAaAAARBZQAOBDAEBXQBgADBJAOQBZATAAAYQAAAahZASQhJAPhgADQgEBWgOBDQgRBZgaAAQgZAAgShZg");
	this.shape_14.setTransform(38.2,38.2);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("Ag9DgQgOhFgEhcQhRgFg/gMQhdgTAAgbQAAgaBdgSQA/gOBRgDQAEhcAOhGQAUhdAaAAQAaAAASBdQAPBFADBcQBmACBLAQQBdASAAAaQAAAbhdATQhLAPhmADQgDBbgPBFQgSBdgaAAQgaAAgUhdg");
	this.shape_15.setTransform(38.2,38.2);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("Ag/DqQgQhJgDhfQhUgFhCgOQhhgTAAgcQAAgbBhgTQBCgOBUgEQADhgAQhIQAThhAcAAQAbAAAUBhQAOBIAEBfQBpACBQARQBgATAAAbQAAAchgATQhQARhpADQgEBegOBJQgUBggbAAQgcAAgThgg");
	this.shape_16.setTransform(38.2,38.2);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AhCDzQgQhMgDhiQhYgGhFgOQhkgTAAgeQAAgcBkgVQBFgNBYgFQADhjAQhMQAVhkAdAAQAbAAAVBkQAQBLADBjQBuADBSAQQBkAVAAAcQAAAehkATQhSARhuAEQgDBhgQBMQgVBkgbAAQgdAAgVhkg");
	this.shape_17.setTransform(38.2,38.2);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AhFD8QgQhOgDhnQhcgFhGgOQhpgVAAgfQAAgdBpgVQBGgPBcgFQADhnAQhNQAWhpAeAAQAdAAAVBpQAQBNAEBmQByADBVASQBoAVAAAdQAAAfhoAVQhVAQhyAEQgEBmgQBOQgVBogdAAQgeAAgWhog");
	this.shape_18.setTransform(38.2,38.2);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AhHEFQgRhSgDhqQhfgFhKgPQhsgVAAggQAAgeBsgWQBKgPBfgFQADhrARhRQAXhsAeAAQAfAAAWBsQAPBRAFBqQB2ADBYASQBsAWAAAeQAAAghsAVQhYASh2AEQgFBpgPBRQgWBsgfAAQgeAAgXhsg");
	this.shape_19.setTransform(38.2,38.2);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AhJEOQgShUgEhuQhhgGhNgPQhwgWAAghQAAgfBwgXQBNgQBhgEQAEhvAShUQAWhwAhAAQAfAAAXBwQAQBUAFBtQB6ADBbATQBwAXAAAfQAAAhhwAWQhbASh6AFQgFBtgQBTQgXBwgfAAQghAAgWhwg");
	this.shape_20.setTransform(38.2,38.2);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AhHEFQgRhRgEhrQhegFhKgPQhtgVABggQgBgeBtgWQBKgPBegFQAEhrARhRQAWhtAfABQAfgBAWBtQAQBQAEBrQB2ADBYASQBsAWABAeQgBAghsAVQhYASh2AEQgEBqgQBQQgWBsgfABQgfgBgWhsg");
	this.shape_21.setTransform(38.2,38.2);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AhFD8QgQhOgEhnQhbgFhIgPQhogVAAgeQAAgdBogWQBIgOBbgFQAEhnAQhPQAWhoAeAAQAdAAAVBoQAQBOAEBnQByADBVARQBpAWAAAdQAAAehpAVQhVAShyADQgEBmgQBOQgVBpgdAAQgeAAgWhpg");
	this.shape_22.setTransform(38.225,38.225);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AhCD0QgQhMgEhjQhXgGhFgOQhmgTAAgeQAAgcBmgVQBFgOBXgEQAEhkAQhLQAVhmAdAAQAcAAAUBmQAPBKAFBjQBtADBTARQBlAVAAAcQAAAehlATQhTAShtADQgFBjgPBLQgUBlgcAAQgdAAgVhlg");
	this.shape_23.setTransform(38.2,38.2);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AhADrQgPhJgDhgQhWgEhCgOQhigTAAgdQAAgaBigVQBCgOBWgDQADhhAPhJQAVhiAbAAQAbAAAUBiQAPBJADBfQBrADBPAQQBiAVAAAaQAAAdhiATQhPAQhrADQgDBfgPBJQgUBigbAAQgbAAgVhig");
	this.shape_24.setTransform(38.2,38.2);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("Ag9DiQgPhGgEhcQhRgFhAgNQhegTAAgbQAAgZBegUQBAgNBRgEQAEhdAPhGQATheAbAAQAaAAATBeQAOBGAEBcQBmACBMAQQBeAUAAAZQAAAbheATQhMAPhmAEQgEBbgOBGQgTBegaAAQgbAAgTheg");
	this.shape_25.setTransform(38.2,38.2);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("Ag7DZQgOhDgDhZQhPgEg+gNQhagSAAgaQAAgZBagSQA+gNBPgEQADhZAOhEQAShaAaAAQAZAAATBaQANBEAEBYQBiADBJAPQBbASAAAZQAAAahbASQhJAPhiADQgEBYgNBDQgTBbgZAAQgaAAgShbg");
	this.shape_26.setTransform(38.225,38.225);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("Ag5DRQgNhBgDhVQhMgFg7gMQhWgRAAgZQAAgYBWgSQA7gMBMgDQADhWANhBQAShWAZAAQAYAAARBWQAOBBADBUQBeADBHAOQBWASAAAYQAAAZhWARQhHAPheADQgDBUgOBBQgRBWgYAAQgZAAgShWg");
	this.shape_27.setTransform(38.225,38.225);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("Ag2DIQgNg+gDhSQhIgDg4gMQhUgQAAgZQAAgWBUgSQA4gLBIgDQADhTANg9QARhUAYAAQAXAAARBUQAMA9AEBRQBZACBEAOQBTASAAAWQAAAZhTAQQhEAOhZACQgEBRgMA+QgRBTgXAAQgYAAgRhTg");
	this.shape_28.setTransform(38.2,38.2);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("Ag0C/QgMg7gDhOQhFgEg2gLQhQgQAAgXQAAgWBQgQQA2gLBFgDQADhPAMg7QAQhQAXAAQAWAAAQBQQAMA7ADBNQBXADBAANQBQAQAAAWQAAAXhQAQQhAANhXADQgDBNgMA7QgQBQgWAAQgXAAgQhQg");
	this.shape_29.setTransform(38.225,38.225);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgxC2QgMg4gDhLQhCgDgzgLQhMgPAAgWQAAgVBMgPQAzgLBCgDQADhLAMg4QAPhMAWAAQAVAAAPBMQAMA4ACBKQBTACA9ANQBMAPAAAVQAAAWhMAPQg9ANhTACQgCBKgMA4QgPBMgVAAQgWAAgPhMg");
	this.shape_30.setTransform(38.225,38.225);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgvCuQgLg2gDhHQg/gEgxgKQhIgOAAgVQAAgTBIgPQAxgKA/gEQADhHALg2QAPhIAVAAQATAAAPBIQALA2ADBHQBOACA7AMQBIAPAAATQAAAVhIAOQg7AMhOADQgDBGgLA2QgPBIgTAAQgVAAgPhIg");
	this.shape_31.setTransform(38.225,38.225);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgtClQgKgzgDhDQg7gEgvgJQhEgOAAgUQAAgSBEgPQAvgJA7gDQADhEAKgzQAPhEATAAQATAAAOBEQAKAzADBDQBKACA4ALQBEAPAAASQAAAUhEAOQg4ALhKACQgDBDgKAzQgOBEgTAAQgTAAgPhEg");
	this.shape_32.setTransform(38.225,38.225);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AgqCcQgLgwgChAQg5gDgsgKQhAgNAAgSQAAgRBAgOQAsgJA5gDQAChAALgxQANhAASAAQASAAAOBAQAKAxABBAQBHACA1AKQBBAOAAARQAAAShBANQg1AMhHABQgBBAgKAwQgOBBgSAAQgSAAgNhBg");
	this.shape_33.setTransform(38.25,38.25);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AgoCTQgJgtgCg8Qg2gDgpgJQg+gMAAgSQAAgQA+gNQApgIA2gDQACg9AJgtQANg+ASAAQAQAAANA+QAJAtACA8QBDACAxAKQA+ANAAAQQAAASg+AMQgxAKhDACQgCA8gJAtQgNA+gQAAQgSAAgNg+g");
	this.shape_34.setTransform(38.225,38.225);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AglCLQgJgrgCg5QgygDgngIQg6gLAAgRQAAgPA6gMQAngIAygDQACg5AJgqQAMg6AQAAQAQAAALA6QAJAqACA5QA/ABAvAKQA5AMAAAPQAAARg5ALQgvAKg/ACQgCA4gJArQgLA5gQAAQgQAAgMg5g");
	this.shape_35.setTransform(38.225,38.225);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AgjCCQgJgpgBg0QgwgDgkgIQg2gKAAgQQAAgPA2gKQAkgIAwgDQABg0AJgpQALg2APAAQAPAAALA2QAJAoABA1QA7ABAsAKQA2AKAAAPQAAAQg2AKQgsAKg7ABQgBA1gJAoQgLA2gPAAQgPAAgLg2g");
	this.shape_36.setTransform(38.25,38.25);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFFF").s().p("AggB5QgJgmgBgxQgsgCgigIQgzgKAAgOQAAgNAzgKQAigIAsgCQABgxAJgmQAJgzAQAAQANAAAKAzQAHAlACAyQA3ABApAJQAzAKAAANQAAAOgzAKQgpAJg3ABQgCAygHAlQgKAzgNAAQgQAAgJgzg");
	this.shape_37.setTransform(38.25,38.25);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFFFFF").s().p("AgfBwQgHgigBguQgpgDgggGQgugKAAgNQAAgMAugKQAggGApgDQABgtAHgkQALguANAAQAMAAAKAuQAHAkABAtQA0ACAlAHQAvAKAAAMQAAANgvAKQglAHg0ACQgBAugHAiQgKAvgMAAQgNAAgLgvg");
	this.shape_38.setTransform(38.25,38.25);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FFFFFF").s().p("AgcBoQgGgggCgqQglgDgdgGQgsgIAAgNQAAgLAsgJQAdgGAlgCQACgqAGggQAJgsANAAQALAAAJAsQAHAgABAqQAvABAjAHQArAJAAALQAAANgrAIQgjAHgvACQgBAqgHAgQgJArgLAAQgNAAgJgrg");
	this.shape_39.setTransform(38.225,38.225);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFFFFF").s().p("AgZBfQgHgdAAgnQgkgCgagFQgngJAAgLQAAgKAngJQAagFAkgBQAAgnAHgeQAIgnAMAAQAJAAAJAnQAFAeACAmQArABAgAGQAnAJAAAKQAAALgnAJQggAGgrABQgCAngFAdQgJAngJAAQgMAAgIgng");
	this.shape_40.setTransform(38.25,38.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_29}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_32}]},1).to({state:[{t:this.shape_33}]},1).to({state:[{t:this.shape_34}]},1).to({state:[{t:this.shape_35}]},1).to({state:[{t:this.shape_36}]},1).to({state:[{t:this.shape_37}]},1).to({state:[{t:this.shape_38}]},1).to({state:[{t:this.shape_39}]},1).to({state:[{t:this.shape_40}]},1).to({state:[{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,76.4,76.4);


(lib.etoile4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgNBlQgEgkABgzQgxAAgkgEQgqgEABgGQgBgEAqgEQAlgEAvgBQAAgzAEglQAEgqAGABQAEgBAEAqQAFAlAAAzQA1AAAmAFQArAEAAAEQAAAGgrAEQgmAEg1AAQAAAzgFAkQgEArgEAAQgGAAgEgrg");
	this.shape.setTransform(30.35,30.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgPB1QgEgrAAg6Qg4gBgpgEQgwgEgBgHQABgFAwgFQApgEA3gBQABg6AEgrQAFgwAGgBQAGABAEAwQAFArAAA6QA+ABAsAEQAxAFgBAFQABAHgxAEQgsAEg+ABQAAA6gFArQgEAxgGgBQgGABgFgxg");
	this.shape_1.setTransform(30.35,30.35);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgRCEQgFgwAAhCQg/gBgvgEQg2gFAAgIQAAgGA2gGQAvgEA+gBQABhCAFgxQAFg2AIAAQAGAAAFA2QAFAxABBCQBFAAAyAFQA3AGAAAGQAAAIg3AFQgyAFhFAAQgBBCgFAwQgFA3gGAAQgIAAgFg3g");
	this.shape_2.setTransform(30.375,30.375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgUCUQgEg2AAhKQhGAAg1gGQg9gFAAgIQAAgIA9gGQA1gFBFAAQAAhLAFg2QAHg9AIAAQAHAAAGA9QAGA2AABLQBOgBA4AGQA9AGAAAIQAAAIg9AFQg4AGhOAAQAABKgGA2QgGA9gHAAQgIAAgHg9g");
	this.shape_3.setTransform(30.35,30.35);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgWCkQgFg8AAhRQhOgBg5gGQhEgGAAgJQAAgIBEgIQA5gEBNgCQABhRAFg8QAHhEAJAAQAJAAAGBEQAHA8AABRQBVABA/AFQBDAIAAAIQAAAJhDAGQg/AGhVABQAABRgHA8QgGBDgJAAQgJAAgHhDg");
	this.shape_4.setTransform(30.35,30.35);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgYCzQgGhBAAhZQhVgBg/gHQhKgHAAgKQAAgJBKgHQA/gGBUgBQABhZAGhCQAIhKAKAAQAJAAAHBKQAHBCAABZQBeAABEAHQBKAHAAAJQAAAKhKAHQhEAHheABQAABZgHBBQgHBKgJAAQgKAAgIhKg");
	this.shape_5.setTransform(30.375,30.375);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgaDCQgGhGgBhhQhcgBhEgHQhRgIAAgLQAAgJBRgJQBEgGBbgBQAChhAGhHQAIhRALAAQAKAAAIBRQAHBHABBhQBmAABJAHQBRAJAAAJQAAALhRAIQhJAHhmABQgBBhgHBGQgIBRgKAAQgLAAgIhRg");
	this.shape_6.setTransform(30.375,30.375);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgcDSQgHhNgBhoQhjgBhKgIQhXgIAAgMQAAgKBXgJQBKgHBjgBQABhpAHhNQAJhXAMAAQAKAAAJBXQAIBNAABpQBuAABQAIQBXAJAAAKQAAAMhXAIQhQAIhuABQAABogIBNQgJBXgKAAQgMAAgJhXg");
	this.shape_7.setTransform(30.375,30.375);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgeDhQgIhSAAhvQhrgChQgIQhdgJABgNQgBgLBdgJQBQgIBqgBQABhxAIhTQAKhdAMABQAMgBAJBdQAIBTABBxQB1AABWAJQBeAJAAALQAAANheAJQhWAIh1ACQgBBvgIBSQgJBegMAAQgMAAgKheg");
	this.shape_8.setTransform(30.4,30.4);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AggDxQgIhYgBh3QhygChVgIQhjgKAAgNQAAgNBjgKQBVgIBxgBQACh4AIhZQAKhjANAAQANAAAJBjQAJBZACB4QB9AABcAJQBjAKAAANQAAANhjAKQhcAIh9ACQgCB3gJBYQgJBjgNAAQgNAAgKhjg");
	this.shape_9.setTransform(30.375,30.375);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgiEAQgJhdgBh/Qh5gChagJQhqgKAAgOQAAgOBqgKQBagJB5gBQABiAAJheQALhqAOAAQANAAAKBqQAKBeABCAQCGAABhAKQBqAKAAAOQAAAOhqAKQhhAKiGABQgBB/gKBdQgKBqgNAAQgOAAgLhqg");
	this.shape_10.setTransform(30.375,30.375);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgkEQQgKhjAAiHQiBgChggJQhwgLAAgPQAAgOBwgMQBggJCAgBQABiIAKhkQALhwAPAAQAOAAALBwQAKBkACCIQCOAABnAKQBwAMAAAOQAAAPhwALQhnAKiOABQgCCHgKBjQgLBwgOAAQgPAAgLhwg");
	this.shape_11.setTransform(30.375,30.375);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgmEfQgLhoAAiPQiIgChlgKQh3gLAAgRQAAgPB3gMQBlgICHgDQABiPALhpQAMh3AQAAQAOAAAMB3QAKBpACCPQCWAABtALQB3AMAAAPQAAARh3ALQhtALiWABQgCCPgKBoQgMB3gOAAQgQAAgMh3g");
	this.shape_12.setTransform(30.4,30.4);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgoEvQgLhugBiXQiPgChqgKQh+gMAAgSQAAgPB+gNQBqgJCOgCQACiXALhvQAMh+ARAAQAQAAAMB+QALBuACCXQCdAAB0AMQB9ANAAAPQAAASh9AMQh0AKidACQgCCXgLBuQgMB9gQAAQgRAAgMh9g");
	this.shape_13.setTransform(30.4,30.4);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgrE+QgKhzgBieQiXgChwgMQiEgMAAgSQAAgRCEgNQBwgKCWgCQACifAKh1QAOiEARAAQARAAANCEQAMB1ABCeQCnABB4AMQCEANAAARQAAASiEAMQh4AMinACQgBCegMBzQgNCEgRAAQgRAAgOiEg");
	this.shape_14.setTransform(30.375,30.375);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgtFNQgLh5gBilQiegCh2gMQiJgOAAgSQAAgRCJgPQB2gLCdgCQACimALh7QAOiJATAAQARAAANCJQANB7ACCmQCuAAB+ANQCLAPAAARQAAASiLAOQh+AMiuACQgCClgNB5QgNCLgRAAQgTAAgOiLg");
	this.shape_15.setTransform(30.4,30.4);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AgvFdQgMh/gBitQilgDh7gMQiRgOAAgTQAAgTCRgOQB7gMCkgCQACiuAMiAQAPiRATAAQATAAANCRQANCAACCuQC2ABCFANQCQAOAAATQAAATiQAOQiFANi2ACQgCCtgNB/QgNCQgTAAQgTAAgPiQg");
	this.shape_16.setTransform(30.4,30.4);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgtFOQgLh6gBilQiegCh3gMQiKgOAAgSQAAgSCKgOQB3gLCdgCQACinALh7QAOiKATAAQARAAANCKQANB7ACCnQCvAAB+ANQCLAOAAASQAAASiLAOQh+AMivACQgCClgNB6QgNCLgRAAQgTAAgOiLg");
	this.shape_17.setTransform(30.4,30.4);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AgrFAQgLh0gBifQiXgChxgMQiFgNAAgRQAAgRCFgNQBxgLCWgBQACigALh2QAOiFARAAQARAAANCFQAMB1ABCgQCoAAB5ANQCFANAAARQAAARiFANQh5AMioACQgBCfgMB0QgNCFgRAAQgRAAgOiFg");
	this.shape_18.setTransform(30.4,30.4);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgpExQgKhvgBiXQiRgChrgLQh/gMAAgRQAAgQB/gNQBrgKCQgCQACiYAKhwQANh/ARAAQAQAAAMB/QAMBwABCYQCgAABzAMQB/ANAAAQQAAARh/AMQhzALigACQgBCXgMBvQgMB/gQAAQgRAAgNh/g");
	this.shape_19.setTransform(30.375,30.375);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgnEjQgKhqgBiQQiJgChngLQh4gLAAgQQAAgPB4gNQBngJCIgCQACiRAKhrQAMh4AQAAQAQAAALB4QALBrABCRQCZAABuALQB4ANAAAPQAAAQh4ALQhuALiZACQgBCQgLBqQgLB4gQAAQgQAAgMh4g");
	this.shape_20.setTransform(30.375,30.375);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AglEUQgKhkAAiJQiDgDhhgJQhzgLABgQQgBgOBzgMQBhgICCgCQABiKAKhlQALhzAQABQAOgBALBzQALBlABCJQCQABBpAKQBzAMAAAOQAAAQhzALQhpAKiQACQgBCJgLBkQgLBzgOAAQgQAAgLhzg");
	this.shape_21.setTransform(30.4,30.4);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AgjEFQgJhfgBiCQh7gBhdgKQhsgKAAgPQAAgNBsgLQBdgJB6gBQACiDAJhgQALhsAOAAQAOAAALBsQAJBgABCCQCJABBjAKQBtALAAANQAAAPhtAKQhjAKiJABQgBCCgJBfQgLBtgOAAQgOAAgLhtg");
	this.shape_22.setTransform(30.4,30.4);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AghD3QgIhagBh6Qh1gChXgJQhmgJAAgOQAAgNBmgLQBXgHB0gCQACh8AIhaQAKhmAOAAQANAAAKBmQAJBaABB8QCBAABeAJQBmALAAANQAAAOhmAJQheAJiBACQgBB6gJBaQgKBmgNAAQgOAAgKhmg");
	this.shape_23.setTransform(30.375,30.375);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgfDpQgIhVgBhzQhtgChTgIQhggJAAgNQAAgMBggKQBTgIBtgBQABh0AIhWQAKhgANAAQAMAAAJBgQAJBWABB0QB5AABZAJQBgAKAAAMQAAANhgAJQhZAIh5ACQgBBzgJBVQgJBggMAAQgNAAgKhgg");
	this.shape_24.setTransform(30.375,30.375);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AgdDaQgIhPAAhtQhngBhNgIQhagIAAgNQAAgLBagJQBNgHBmgBQABhtAIhQQAJhaAMAAQALAAAJBaQAIBQABBtQByAABTAIQBaAJAAALQAAANhaAIQhTAIhyABQgBBtgIBPQgJBagLAAQgMAAgJhag");
	this.shape_25.setTransform(30.375,30.375);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgbDLQgHhKAAhlQhhgBhHgHQhVgIAAgMQAAgKBVgIQBHgHBggBQABhmAHhKQAJhVALAAQAKAAAIBVQAIBKABBmQBqAABNAIQBVAIAAAKQAAAMhVAIQhNAHhqABQgBBlgIBKQgIBVgKAAQgLAAgJhVg");
	this.shape_26.setTransform(30.375,30.375);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgZC9QgGhEgBheQhZgChCgGQhPgIAAgKQAAgKBPgIQBCgGBZgBQABhfAGhEQAIhPALAAQAJAAAIBPQAHBEABBfQBiAABIAHQBOAIAAAKQAAAKhOAIQhIAGhiACQgBBegHBEQgIBOgJAAQgLAAgIhOg");
	this.shape_27.setTransform(30.35,30.35);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgXCuQgGg/AAhXQhTAAg9gHQhIgGgBgKQABgJBIgHQA9gGBSgBQABhXAGhAQAIhIAJgBQAJABAHBIQAHBAAABXQBbAABCAHQBIAHAAAJQAAAKhIAGQhCAHhbAAQAABXgHA/QgHBIgJAAQgJAAgIhIg");
	this.shape_28.setTransform(30.35,30.35);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AgVCgQgGg7AAhPQhLgBg5gFQhCgHAAgJQAAgIBCgGQA5gGBLAAQAAhQAGg7QAHhCAJAAQAHAAAHBCQAGA7ABBPQBTABA9AGQBCAGAAAIQAAAJhCAHQg9AFhTABQgBBPgGA7QgHBCgHAAQgJAAgHhCg");
	this.shape_29.setTransform(30.375,30.375);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgTCRQgFg1AAhIQhFgBgzgFQg8gGAAgIQAAgHA8gGQAzgFBEAAQABhJAFg1QAGg8AIAAQAHAAAGA8QAFA1ABBIQBMABA3AFQA8AGAAAHQAAAIg8AGQg3AFhMABQgBBIgFA1QgGA8gHAAQgIAAgGg8g");
	this.shape_30.setTransform(30.375,30.375);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgRCCQgEgvgBhBQg9gBgvgEQg2gFAAgIQAAgGA2gGQAvgDA9gBQABhCAEgwQAGg2AHAAQAGAAAFA2QAFAwABBCQBEAAAxAEQA2AGAAAGQAAAIg2AFQgxAEhEABQgBBBgFAvQgFA2gGAAQgHAAgGg2g");
	this.shape_31.setTransform(30.35,30.35);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgPB0QgEgqAAg6Qg3gBgpgEQgwgEAAgHQAAgFAwgFQApgEA2gBQABg6AEgqQAFgwAGAAQAGAAAEAwQAFAqAAA6QA9ABAsAEQAwAFAAAFQAAAHgwAEQgsAEg9ABQAAA6gFAqQgEAwgGAAQgGAAgFgwg");
	this.shape_32.setTransform(30.35,30.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_29}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_32}]},1).to({state:[{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-18.9,-18.9,98.69999999999999,98.69999999999999);


(lib.etoile3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgZCQQgIgvgBg+Qg+gCgvgIQg8gLAAgOQAAgOA8gKQAvgIA+gBQABg/AIgvQAKg8APAAQAOAAAKA8QAIAvACA+QA/ACAwAIQA7AKAAAOQAAAOg7ALQgwAIg/ACQgCA+gIAvQgKA8gOAAQgPAAgKg8g");
	this.shape.setTransform(28.45,28.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgaCZQgJgzgBhBQhDgCgwgIQhAgMAAgPQAAgPBAgKQAwgJBDgBQABhCAJgzQAKg/AQAAQAPAAAKA/QAKAzABBBQBCACAzAJQA/AKAAAPQAAAPg/AMQgzAIhCACQgBBBgKAzQgKA/gPAAQgQAAgKg/g");
	this.shape_1.setTransform(28.45,28.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgcChQgJg0gBhGQhGgCg0gJQhDgMAAgQQAAgPBDgMQA0gJBGgCQABhFAJg1QALhDARAAQAPAAAMBDQAKA1ABBFQBHACA1AJQBCAMAAAPQAAAQhCAMQg1AJhHACQgBBGgKA0QgMBDgPAAQgRAAgLhDg");
	this.shape_2.setTransform(28.45,28.45);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgeCpQgJg3gChJQhIgCg3gJQhHgNAAgRQAAgQBHgNQA3gJBIgCQAChJAJg4QAMhGASAAQAQAAAMBGQAKA4ACBJQBKACA4AJQBGANAAAQQAAARhGANQg4AJhKACQgCBJgKA3QgMBHgQAAQgSAAgMhHg");
	this.shape_3.setTransform(28.45,28.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgfCyQgKg6gBhNQhNgCg6gKQhKgNAAgSQAAgRBKgNQA6gKBNgBQABhOAKg6QANhKASAAQARAAANBKQAKA6ACBNQBOACA6AKQBKANAAARQAAAShKANQg6AKhOACQgCBNgKA6QgNBKgRAAQgSAAgNhKg");
	this.shape_4.setTransform(28.45,28.45);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AggC6QgLg8gBhRQhRgDg8gKQhOgNAAgTQAAgSBOgOQA8gKBRgBQABhRALg+QANhNATAAQASAAANBNQALA+ACBQQBRACA+AKQBNAOAAASQAAAThNANQg+AKhRADQgCBRgLA8QgNBOgSAAQgTAAgNhOg");
	this.shape_5.setTransform(28.45,28.45);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgiDCQgLg/gChUQhUgDg/gLQhRgNAAgUQAAgTBRgOQA/gLBUgCQAChUALhAQAOhRAUAAQATAAANBRQAMBAACBTQBVADBAALQBRAOAAATQAAAUhRANQhAALhVADQgCBUgMA/QgNBSgTAAQgUAAgOhSg");
	this.shape_6.setTransform(28.45,28.45);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgkDLQgLhDgChXQhYgDhCgLQhUgOAAgVQAAgUBUgOQBCgMBYgCQAChYALhDQAPhUAVAAQAUAAAOBUQAMBDACBXQBYADBDAMQBVAOAAAUQAAAVhVAOQhDALhYADQgCBXgMBDQgOBVgUAAQgVAAgPhVg");
	this.shape_7.setTransform(28.45,28.45);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgmDTQgLhEgChcQhbgChFgMQhYgPAAgWQAAgUBYgQQBFgMBbgCQAChcALhGQAQhXAWAAQAVAAAOBXQAMBGADBcQBdACBFAMQBYAQAAAUQAAAWhYAPQhFAMhdACQgDBcgMBEQgOBZgVAAQgWAAgQhZg");
	this.shape_8.setTransform(28.45,28.45);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgnDcQgMhIgChfQhfgChIgNQhbgQAAgWQAAgVBbgRQBIgMBfgCQAChgAMhIQAQhbAXAAQAVAAAQBbQANBJACBfQBgACBIAMQBcARAAAVQAAAWhcAQQhIANhgACQgCBfgNBIQgQBcgVAAQgXAAgQhcg");
	this.shape_9.setTransform(28.45,28.45);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgpDkQgMhKgChiQhjgDhKgOQhfgQAAgXQAAgXBfgQQBKgNBjgCQAChjAMhMQARheAYAAQAWAAAQBeQANBMADBiQBkAEBLAMQBfAQAAAXQAAAXhfAQQhLAOhkADQgDBigNBKQgQBggWAAQgYAAgRhgg");
	this.shape_10.setTransform(28.45,28.45);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgqDtQgNhNgBhmQhngDhNgOQhjgRAAgYQAAgXBjgRQBNgNBngCQABhoANhNQAShjAYAAQAYAAAQBjQAOBNACBnQBoADBOANQBiARAAAXQAAAYhiARQhOAOhoADQgCBmgOBNQgQBjgYAAQgYAAgShjg");
	this.shape_11.setTransform(28.4,28.4);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgrD2QgNhQgDhqQhqgDhPgOQhngSAAgZQAAgYBngSQBPgNBqgCQADhrANhRQAShmAZAAQAYAAASBmQANBRAEBpQBqAEBRANQBmASAAAYQAAAZhmASQhRAOhqADQgEBqgNBQQgSBmgYAAQgZAAgShmg");
	this.shape_12.setTransform(28.4,28.4);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgsD+QgOhSgDhuQhugDhSgPQhqgSAAgaQAAgYBqgTQBSgOBugDQADhuAOhTQAShqAaAAQAZAAASBqQAPBTADBtQBvAEBTAOQBpATAAAYQAAAahpASQhTAPhvADQgDBugPBSQgSBqgZAAQgaAAgShqg");
	this.shape_13.setTransform(28.4,28.4);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AguEHQgOhWgDhxQhygEhUgPQhugSAAgbQAAgaBugSQBUgPBygDQADhxAOhXQAThtAbAAQAZAAATBtQAPBXADBwQBzAEBWAPQBtASAAAaQAAAbhtASQhWAPhzAEQgDBxgPBWQgTBtgZAAQgbAAgThtg");
	this.shape_14.setTransform(28.4,28.4);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgvEPQgQhYgCh1Qh1gDhYgQQhxgTAAgcQAAgaBxgUQBYgPB1gCQACh3AQhYQAThxAcAAQAbAAASBxQAQBYADB2QB2ADBaAPQBwAUAAAaQAAAchwATQhaAQh2ADQgDB1gQBYQgSBxgbAAQgcAAgThxg");
	this.shape_15.setTransform(28.4,28.4);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AgyEXQgPhbgCh4Qh5gDhbgRQh0gTAAgdQAAgcB0gTQBbgQB5gDQACh5APhcQAVh0AdAAQAcAAATB0QAQBcADB5QB6ADBcAQQB0ATAAAcQAAAdh0ATQhcARh6ADQgDB4gQBbQgTB1gcAAQgdAAgVh1g");
	this.shape_16.setTransform(28.4,28.4);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgzEgQgPhegDh8Qh9gEhdgQQh4gVAAgdQAAgdB4gUQBdgQB9gDQADh9APhfQAVh3AeAAQAcAAAUB3QARBfAEB8QB9AEBeAQQB4AUAAAdQAAAdh4AVQheAQh9AEQgEB8gRBeQgUB4gcAAQgeAAgVh4g");
	this.shape_17.setTransform(28.4,28.4);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("Ag1EoQgQhggDiAQh/gEhhgRQh7gUAAgfQAAgdB7gWQBhgQB/gDQADiBAQhhQAXh7AeAAQAdAAAVB7QARBhAECAQCAAEBiAQQB7AWAAAdQAAAfh7AUQhiARiAAEQgECAgRBgQgVB8gdAAQgeAAgXh8g");
	this.shape_18.setTransform(28.4,28.4);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("Ag2ExQgRhjgCiEQiEgEhjgRQh/gWAAgfQAAgeB/gWQBjgRCEgDQACiEARhlQAXh+AfAAQAeAAAVB+QASBlADCDQCGAEBkARQB+AWAAAeQAAAfh+AWQhkARiGAEQgDCEgSBjQgVB/geAAQgfAAgXh/g");
	this.shape_19.setTransform(28.4,28.4);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("Ag3E6QgRhngDiHQiIgEhmgSQiCgWAAggQAAgfCCgXQBmgRCIgDQADiIARhnQAWiCAhAAQAeAAAXCCQARBnAECHQCJAEBnARQCCAXAAAfQAAAgiCAWQhnASiJAEQgECHgRBnQgXCCgeAAQghAAgWiCg");
	this.shape_20.setTransform(28.4,28.4);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("Ag2EyQgRhkgCiEQiFgEhjgRQh+gWgBgfQABgeB+gWQBjgRCFgDQACiEARhlQAXh/AfAAQAeAAAVB/QASBlADCDQCFAEBlARQB+AWAAAeQAAAfh+AWQhlARiFAEQgDCEgSBkQgVB+geAAQgfAAgXh+g");
	this.shape_21.setTransform(28.4,28.4);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("Ag1EpQgQhhgDiAQiAgEhhgQQh7gWAAgeQAAgeB7gVQBhgQCAgDQADiBAQhiQAXh7AeAAQAdAAAVB7QARBiAECAQCBAEBiAQQB7AVAAAeQAAAeh7AWQhiAQiBAEQgECAgRBhQgVB8gdAAQgeAAgXh8g");
	this.shape_22.setTransform(28.4,28.4);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgzEhQgQhegDh9Qh9gEhdgQQh5gVAAgdQAAgdB5gUQBdgRB9gCQADh+AQhfQAVh4AdAAQAdAAAUB4QARBfAEB9QB+ADBfARQB4AUAAAdQAAAdh4AVQhfAQh+AEQgEB9gRBeQgUB5gdAAQgdAAgVh5g");
	this.shape_23.setTransform(28.425,28.425);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgyEZQgPhcgDh5Qh5gEhbgQQh1gTAAgdQAAgcB1gUQBbgQB5gCQADh6APhdQAVh0AdAAQAbAAAUB0QAQBdAEB5QB6ADBdAQQB0AUAAAcQAAAdh0ATQhdAQh6AEQgEB5gQBcQgUB1gbAAQgdAAgVh1g");
	this.shape_24.setTransform(28.425,28.425);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AgwERQgPhZgDh2Qh2gDhYgQQhygTAAgcQAAgbBygUQBYgPB2gCQADh3APhaQAUhxAcAAQAaAAAUBxQAPBaAEB2QB3ADBaAPQBxAUAAAbQAAAchxATQhaAQh3ADQgEB2gPBZQgUBygaAAQgcAAgUhyg");
	this.shape_25.setTransform(28.425,28.425);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AguEJQgPhWgChzQhzgDhWgPQhvgTAAgbQAAgaBvgTQBWgPBzgDQAChzAPhWQAThvAbAAQAaAAASBvQAQBXADByQBzAEBYAOQBuATAAAaQAAAbhuATQhYAPhzADQgDBzgQBWQgSBugaABQgbgBgThug");
	this.shape_26.setTransform(28.4,28.4);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgtEBQgOhUgDhvQhvgDhTgPQhrgRAAgbQAAgZBrgTQBTgOBvgDQADhvAOhVQAShqAbAAQAZAAASBqQAPBVADBvQBwADBVAOQBqATAAAZQAAAbhqARQhVAPhwADQgDBvgPBUQgSBrgZAAQgbAAgShrg");
	this.shape_27.setTransform(28.4,28.4);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgsD5QgOhRgChsQhrgDhRgOQhogSAAgZQAAgYBogSQBRgOBrgDQAChsAOhRQAShoAaAAQAYAAASBoQAOBRADBsQBtADBRAOQBoASAAAYQAAAZhoASQhRAOhtADQgDBsgOBRQgSBogYAAQgaAAgShog");
	this.shape_28.setTransform(28.425,28.425);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AgqDxQgOhPgChoQhogDhOgNQhkgSAAgYQAAgYBkgRQBOgNBogDQAChoAOhPQARhkAZAAQAXAAARBkQAOBPADBoQBpADBPANQBkARAAAYQAAAYhkASQhPANhpADQgDBogOBPQgRBkgXAAQgZAAgRhkg");
	this.shape_29.setTransform(28.425,28.425);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgpDpQgNhMgChlQhkgDhMgNQhhgQAAgYQAAgXBhgQQBMgNBkgDQAChlANhMQARhhAYAAQAXAAAQBhQANBMADBlQBmADBMANQBhAQAAAXQAAAYhhAQQhMANhmADQgDBlgNBMQgQBhgXAAQgYAAgRhhg");
	this.shape_30.setTransform(28.425,28.425);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgoDhQgMhKgChgQhhgDhJgNQhdgQAAgXQAAgWBdgQQBJgNBhgCQAChhAMhKQARhdAXAAQAWAAAQBdQANBKACBgQBiADBKANQBdAQAAAWQAAAXhdAQQhKANhiADQgCBggNBKQgQBdgWAAQgXAAgRhdg");
	this.shape_31.setTransform(28.425,28.425);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgmDZQgMhHgChdQhegDhGgNQhagPAAgWQAAgVBagQQBGgMBegCQACheAMhHQAQhaAWAAQAVAAAPBaQANBHACBdQBfADBHAMQBaAQAAAVQAAAWhaAPQhHANhfADQgCBdgNBHQgPBagVAAQgWAAgQhag");
	this.shape_32.setTransform(28.425,28.425);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AglDRQgLhFgChZQhagDhEgMQhWgPAAgVQAAgUBWgPQBEgMBagCQAChaALhFQAQhWAVAAQAUAAAPBWQAMBFACBZQBbADBFAMQBWAPAAAUQAAAVhWAPQhFAMhbADQgCBZgMBFQgPBWgUAAQgVAAgQhWg");
	this.shape_33.setTransform(28.425,28.425);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AgjDJQgLhCgChXQhXgChBgMQhTgOAAgUQAAgTBTgPQBBgLBXgCQAChXALhCQAOhTAVAAQAUAAANBTQAMBCADBWQBXADBCALQBTAPAAATQAAAUhTAOQhCAMhXACQgDBXgMBCQgNBTgUAAQgVAAgOhTg");
	this.shape_34.setTransform(28.45,28.45);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AgiDBQgLhAgBhSQhTgDg/gLQhQgNAAgUQAAgSBQgOQA/gMBTgBQABhUALg/QAOhQAUAAQASAAAOBQQALA/ADBTQBTACBAAMQBPAOABASQgBAUhPANQhAALhTADQgDBSgLBAQgOBQgSAAQgUAAgOhQg");
	this.shape_35.setTransform(28.45,28.45);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AggC4QgKg8gChPQhQgDg7gKQhNgNAAgTQAAgSBNgNQA7gKBQgCQAChQAKg9QANhMATAAQASAAANBMQALA9ACBPQBQADA9AKQBMANAAASQAAAThMANQg9AKhQADQgCBPgLA8QgNBNgSAAQgTAAgNhNg");
	this.shape_36.setTransform(28.425,28.425);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFFF").s().p("AgfCwQgJg5gChMQhMgCg5gKQhKgNAAgSQAAgRBKgMQA5gKBMgCQAChNAJg6QANhJASAAQARAAANBJQAKA6ACBMQBNADA6AKQBJAMAAARQAAAShJANQg6AKhNACQgCBMgKA5QgNBKgRAAQgSAAgNhKg");
	this.shape_37.setTransform(28.425,28.425);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFFFFF").s().p("AgdCoQgJg3gChIQhJgCg2gKQhGgMAAgRQAAgQBGgMQA2gJBJgCQAChJAJg4QAMhFARAAQARAAALBFQAKA4ACBIQBJADA4AJQBFAMAAAQQAAARhFAMQg4AKhJACQgCBIgKA3QgLBGgRAAQgRAAgMhGg");
	this.shape_38.setTransform(28.425,28.425);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FFFFFF").s().p("AgcCgQgJg0gBhFQhFgDg0gIQhDgMAAgQQAAgPBDgMQA0gJBFgCQABhFAJg0QALhDARAAQAQAAALBDQAJA0ACBFQBGACA0AJQBDAMAAAPQAAAQhDAMQg0AIhGADQgCBFgJA0QgLBDgQAAQgRAAgLhDg");
	this.shape_39.setTransform(28.45,28.45);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFFFFF").s().p("AgaCYQgJgygBhBQhCgCgxgIQg/gMAAgPQAAgPA/gKQAxgJBCgBQABhDAJgxQAKg/AQAAQAPAAAKA/QAKAxABBCQBCACAzAJQA+AKABAPQgBAPg+AMQgzAIhCACQgBBBgKAyQgKBAgPAAQgQAAgKhAg");
	this.shape_40.setTransform(28.45,28.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_29}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_32}]},1).to({state:[{t:this.shape_33}]},1).to({state:[{t:this.shape_34}]},1).to({state:[{t:this.shape_35}]},1).to({state:[{t:this.shape_36}]},1).to({state:[{t:this.shape_37}]},1).to({state:[{t:this.shape_38}]},1).to({state:[{t:this.shape_39}]},1).to({state:[{t:this.shape_40}]},1).to({state:[{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-16,-16,88.8,88.8);


(lib.etoile2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgIB2IgDgyIgCg3Qg8AAgsgEQgxgDAAgGQAAgFAxgDQAsgEA8AAQABg8AEgtQAEgxAEAAQAFAAAEAxQAEAtAAA8QApAAAiACIAUABIAKABQAxADAAAFQAAAGgxADIgKABIgUABQgiACgpAAIgBA3IgDAyQgEAxgFAAQgEAAgEgxg");
	this.shape.setTransform(32.35,32.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AAACvQgFgDgEgwIAAgDQgCgWAAgbQgCgcAAgeIgCgBQg+AAgugDIgBAAQgygEAAgGQAAgFAzgEIABAAQAugEA+AAIABgBQABg+ADgvQAEgtAFgFIAAgBQAGAAADAzIAAABQAEAvAAA+IADAAQApABAjACIAUABIAMAAIACAAQAxAEAAAFIgBABQgFAFgtAEIgEAAIgHABIgVABQgjABgrAAIgBAEIgBA2IgDA1IAAACQgDAxgGAAIAAAAg");
	this.shape_1.setTransform(32.35,32.35);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAAC2QgFgCgEgzIAAgCQgCgYgBgcIgCg8IgCAAQhAgBgwgEIgBAAQg0gEAAgGQAAgFA1gEIABAAQAwgEBBgBIAAAAQAAhCAFgwQADgwAGgFIAAAAQAGAAAEA1IAAABQAEAwAABBIACAAQArABAlACIAVABIAMABIACAAQAzAEAAAFIAAABQgFAGgwADIgDAAIgIABIgVABIhSADIgBACIgBA5IgDA2IAAAEQgEAygGAAIAAAAg");
	this.shape_2.setTransform(32.35,32.35);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AAAC+QgFgCgFg1IAAgCQgCgZgBgdQgCgeAAghIgBgBQhDAAgzgEIAAAAQg3gFAAgGQgBgFA4gFIABAAQAygEBEAAIAAgBQABhEAEgzQAFgzAFgDIAAgBQAGAAAEA3IAAABQAEAyABBEIACABQAsAAAnADIAXABIAMAAIABAAQA2AFAAAFIAAABQgFAFgyAFIgDAAIgIABIgXABQgmACgvAAIgBADQAAAfgCAbIgDA6IAAACQgEA2gGAAIAAAAg");
	this.shape_3.setTransform(32.35,32.35);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAADGQgGgCgEg3IAAgDIgEg4QgBgfAAgjIgBgBQhHAAg0gEIgBAAQg4gFgBgGQAAgGA5gEIABAAQA1gFBGAAIABgBQAAhHAFg0QAEg2AGgEIAAAAQAGABAEA4IAAABQAFA1ABBHIABAAQAvAAAnADIAYABIANABIACAAQA3AEACAGIgBABQgEAGg0AEIgEAAIgJABIgXABQgpACgwAAIgBADIgBA9IgFA8IAAADQgEA3gGABIAAAAg");
	this.shape_4.setTransform(32.35,32.3667);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAADOQgFgCgFg5IAAgDQgDgbgBggQgBgfgBglIgBgBQhJAAg2gFIgBAAQg7gEgBgHIAAAAQAAgFA8gFIABAAQA2gFBKAAIAAgBQABhKAFg2QAEg5AGgEIAAAAQAHACAEA6IAAABQAEA2ABBKIACABQAxAAApACIAYACIANABIACAAQA6AEABAGIAAABQgFAGg2AEIgDAAIgJABIgZACQgpACgzAAIgCADIgBA/IgEA+IAAADQgEA6gHABIAAAAg");
	this.shape_5.setTransform(32.35,32.35);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AAADWQgGgCgFg7IAAgDQgDgcgBghIgBhHIgBgBQhNgBg4gEIgBAAQg9gFgBgHIAAAAQAAgGA+gFIABAAQA5gEBMgBIABAAQAAhOAFg4IAAgBQAEg6AHgEIAAAAQAHACAEA8IAAABQAFA5ABBNIABAAQAzABAqABIAaACIAOABIACAAQA7AFACAGIAAAAQgEAHg5AFIgEAAIgJABIgZACQgrABg1ABIgCACIgBBCIgFBBIAAADQgEA8gHABIAAAAg");
	this.shape_6.setTransform(32.35,32.35);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AAADeQgGgCgFg+IAAgDQgDgdgBgiIgChJIgBgCQhPAAg6gFIgCAAQg+gFgCgHIAAAAQAAgHBAgFIACAAQA6gEBPgBIABAAQAAhQAGg7IAAAAQAEg9AHgDIAAgBQAHACAFA/IAAABQAEA6ABBPIACABQA1ABAsACIAaABIAOABIACAAQA+AFACAHIAAAAQgEAHg7AFIgEAAIgKABIgaACQgsACg4AAIgCACIgBBFIgEBDIAAADQgFA+gHACIAAAAg");
	this.shape_7.setTransform(32.35,32.3667);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AAADlQgHgBgFhAIAAgDQgCgegCgjQgBgkAAgpIgBgBQhTAAg8gFIgBAAQhBgGgCgHIAAAAQAAgHBDgFIABAAQA8gFBTAAIABAAQAAhTAFg9IAAAAQAFhAAHgDIAAgBQAIADAEBAIAAABQAGA9AABSIABABQA3AAAtACIAcACIAPABIABAAQBBAFABAHIAAAAQgDAHg9AGIgEAAIgKABIgbACQguACg6AAIgCACQAAAmgBAhIgFBFIAAADQgEBBgIABIAAAAg");
	this.shape_8.setTransform(32.35,32.35);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AAADtQgGgBgHhCIAAgEQgCgfgBgkQgCglAAgqIgBgCQhUAAg/gFIgCAAQhDgFgBgIIAAAAQAAgHBEgGIACAAQA+gFBVAAIABAAQAAhWAFg/IAAAAQAGhCAHgDIAAAAQAIACAFBCIAAABQAFA/ABBVIAAABQA5AAAwADIAcABIAQABIABAAQBCAGACAHIAAAAQgDAIg/AFIgFAAIgKABIgcACQgvACg8AAIgCACQgBAngBAjIgEBHIAAAEQgFBCgIACIAAAAg");
	this.shape_9.setTransform(32.35,32.3625);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AAAD1QgHgBgGhEIAAgEQgDgggBgmQgCglAAgsIgBgCQhXAAhAgFIgCAAQhFgGgCgIIAAAAQAAgHBHgGIABAAQBAgFBYAAIABgBQABhYAFhBIAAgBQAFhEAIgDIAAAAQAIADAFBEIAAABQAFBBABBXIABACQA6AAAxACIAeACIAQABIABAAQBFAGACAHIAAAAQgDAIhCAGIgEAAIgLABIgcABQgyADg9AAIgDACIgBBMQgCAogDAiIAAADQgFBFgIACIAAAAg");
	this.shape_10.setTransform(32.375,32.375);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AAAD9QgHgCgHhGIAAgDQgDghAAgnIgChUIgBgCQhbgBhCgFIgBAAQhIgFgCgJIAAAAQAAgHBJgGIABAAQBCgGBbAAIACAAQAAhcAFhDIAAAAQAGhIAIgBIAAgBQAJADAEBGIAAABQAGBDAABbIABABQA9AAAyADIAfABIARACIABAAQBGAFADAIIAAAAQgDAIhEAGIgEAAIgLABIgdACQg0ADg/AAIgEABIAABPQgCApgEAjIAAAEQgEBGgJADIAAAAg");
	this.shape_11.setTransform(32.35,32.35);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AAAEFQgHgCgHhIIAAgEQgDgigBgoIgChWIgBgDQhdAAhEgGIgCAAQhJgFgDgJIAAAAQAAgIBLgGIACAAQBEgFBdgBIACAAQAAheAGhFIAAgBQAGhKAIgCIAAAAQAJADAFBJIAAABQAFBEABBdIABACQA/ABAzACIAfACIASABIACAAQBIAGADAIIAAAAQgCAIhHAGIgFAAIgLABIgdACQg2ADhBAAIgEABIgBBSQgCAqgDAkIAAAEQgFBJgJADIAAAAg");
	this.shape_12.setTransform(32.35,32.3625);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AAAENQgHgCgIhKIAAgEQgCgjgBgpQgCgqAAgvIgCgDQhfAAhHgGIgBAAQhMgGgDgJIAAAAQAAgHBOgHIACAAQBFgGBgAAIADAAQAAhhAFhHIAAgBQAHhMAIgDIAAAAQAJAEAGBKIAAABQAGBHAABgIAAACQBBAAA1ADIAhABIARACIACAAQBLAGADAIIAAAAQgDAJhIAGIgFAAIgLABIgfACQg3ADhDAAIgEABQAAAsgCAoQgBAsgDAlIAAADQgGBMgJADIAAAAg");
	this.shape_13.setTransform(32.35,32.35);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AAAEUQgIgBgHhMIAAgFQgDgkgBgqQgCgrAAgxIgBgDQhiAAhJgGIgCAAQhOgGgDgJIAAAAQAAgIBQgHIACAAQBIgGBiAAIADAAQAAhkAGhJIAAgBQAHhPAIgBIAAAAQAKADAFBMIAAABQAGBJAABjIABACQBCAAA3ADIAiACIASABIACAAQBMAGAEAJIAAAAQgCAJhLAGIgFAAIgMABIgfACQg5ADhFAAIgFABQAAAugBAoQgBAugEAmIAAAEQgFBNgKADIAAAAg");
	this.shape_14.setTransform(32.35,32.3625);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AAAEcQgIgBgHhPIAAgEQgEglAAgrQgCgsgBgzIgBgDQhlAAhKgGIgCAAQhQgHgEgIIAAgBQAAgIBSgHIADAAQBJgGBmgBIACAAQAAhmAHhMIAAAAQAGhSAJgBIAAAAQAJAEAHBOIAAABQAFBLABBlIAAACQBFABA4ADIAiABIATACIACAAQBPAGAEAJIAAAAQgCAJhNAHIgGAAIgLABIghACQg6ADhHAAIgFABQAAAvgCApQgBAvgDAnIAAAEQgHBQgJADIAAAAg");
	this.shape_15.setTransform(32.35,32.3625);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AAAEkQgIgBgIhRIAAgEQgDgmgBgtQgCgtgBg0IAAgDQhogBhNgFIgCAAQhSgHgDgJIAAgBQAAgIBUgIIACAAQBMgFBogBIACAAQABhqAGhNIAAgBQAHhUAJgBIAAAAQAKAEAGBRIAAAAQAGBNAABoIABADQBGABA6ACIAkACIATABIABAAQBSAHADAJIAAAAQgBAJhQAIIgFAAIgMABIghABQg8ADhKABIgFABQAAAwgBArQgCAvgDAoIAAAFQgGBSgKADIAAAAg");
	this.shape_16.setTransform(32.35,32.35);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AAAEsQgJAAgHhUIAAgFQgEgmgBgvIgChjIgBgDQhrgBhOgGIgCAAQhVgHgDgJIAAgBQAAgJBWgHIACAAQBPgGBqgBIADAAQAAhsAHhQIAAgBQAGhWAKgBIAAABQAKAEAGBSIAAABQAHBPAABrIABACQBIABA6ADIAlACIAUABIACAAQBTAHAEAJIAAAAQgBAJhSAIIgFAAIgNABIgiACQg9ADhMABIgFAAIgBBdQgCAygEAoIAAAGQgGBTgKAEIAAAAg");
	this.shape_17.setTransform(32.35,32.35);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AAAE0QgJgBgHhVIAAgFQgEgogCgvQgCgwAAg2IAAgEQhuAAhQgHIgCAAQhXgHgEgJIAAgBQAAgJBZgHIACAAQBQgHBuAAIACgBQABhuAHhSIAAgBQAHhZAJgBIAAAAQAKAFAHBUIAAABQAGBRABBuIAAADQBKAAA9ADIAlACIAVACIABAAQBWAGAEAKIAAAAQgBAJhTAIIgHAAIgMABIgjACQhAAEhNAAIgFAAQAAAzgCAtQgCAygDArIAAAEQgHBXgKAEIAAAAg");
	this.shape_18.setTransform(32.35,32.3625);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AAAE8QgJAAgIhZIAAgEQgEgpgBgwQgCgxgBg5IAAgDQhwgBhTgGIgCAAQhZgIgDgJIAAgBQAAgJBagHIACAAQBTgIBwAAIACAAQABhyAHhUIAAgBQAHhcAKABIAAAAQALAFAGBVIAAABQAHBUABBxIAAACQBLAAA+AEIAnACIAWACIABAAQBXAHAFAJIAAAAQgBAKhWAIIgFAAIgOABIgkACQhAADhQABIgFAAQAAA0gCAuQgCA0gEArIAAAFQgGBZgLAEIAAAAg");
	this.shape_19.setTransform(32.35,32.35);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgRDkQgIhVAAh1Qh1gBhVgHQhfgHgBgLQABgJBfgIQBVgHB1gBQAAh1AIhWQAHhfAKAAQAKAAAIBfQAGBWABB1QB1ABBXAHQBfAIAAAJQAAALhfAHQhXAHh1ABQgBB1gGBVQgIBfgKABQgKgBgHhfg");
	this.shape_20.setTransform(32.35,32.35);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AgRDgQgHhUgBhzQhygBhUgGQhdgIABgKQgBgJBdgHQBUgIByAAQABhzAHhUQAHhcAKAAQALAAAGBcQAHBUABBzQByAABVAIQBcAHAAAJQAAAKhcAIQhVAGhyABQgBBzgHBUQgGBdgLgBQgKABgHhdg");
	this.shape_21.setTransform(32.35,32.35);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AgQDaQgIhSAAhvQhwgBhRgHQhbgHAAgKQAAgJBbgHQBRgHBwgBQAAhvAIhTQAHhbAJABQAKgBAHBbQAGBTABBvQBwABBTAHQBaAHAAAJQAAAKhaAHQhTAHhwABQgBBvgGBSQgHBbgKAAQgJAAgHhbg");
	this.shape_22.setTransform(32.35,32.35);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgQDWQgHhRgBhtQhtAAhQgHQhYgHAAgKQAAgJBYgHQBQgHBtAAQABhtAHhRQAHhYAJAAQAKAAAHBYQAGBRABBtQBtAABRAHQBYAHAAAJQAAAKhYAHQhRAHhtAAQgBBtgGBRQgHBYgKAAQgJAAgHhYg");
	this.shape_23.setTransform(32.35,32.35);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgQDQQgGhOgBhrQhqAAhOgGQhXgIAAgJQAAgIBXgIQBOgGBqAAQABhrAGhPQAHhWAJAAQAKAAAGBWQAHBPAABrQBrAABPAGQBWAIAAAIQAAAJhWAIQhPAGhrAAQAABrgHBOQgGBXgKAAQgJAAgHhXg");
	this.shape_24.setTransform(32.35,32.35);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AgQDMQgFhNgBhpQhpABhMgHQhUgGAAgKQAAgIBUgHQBMgHBpAAQABhoAFhNQAIhUAIAAQAJAAAHBUQAGBNAABoQBpAABNAHQBUAHAAAIQAAAKhUAGQhNAHhpgBQAABpgGBNQgHBUgJAAQgIAAgIhUg");
	this.shape_25.setTransform(32.35,32.35);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgPDHQgGhLgBhmQhlgBhKgFQhTgHAAgJQAAgIBTgHQBKgFBlgBQABhmAGhKQAGhTAJAAQAJAAAGBTQAGBKAABmQBmABBMAFQBSAHAAAIQAAAJhSAHQhMAFhmABQAABmgGBLQgGBSgJAAQgJAAgGhSg");
	this.shape_26.setTransform(32.35,32.35);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgPDBQgFhIgBhkQhjAAhJgFQhPgHAAgJQAAgIBPgHQBJgFBjAAQABhkAFhJQAHhPAIAAQAJAAAGBPQAGBJAABkQBjAABJAFQBQAHAAAIQAAAJhQAHQhJAFhjAAQAABkgGBIQgGBQgJAAQgIAAgHhQg");
	this.shape_27.setTransform(32.35,32.35);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgOC9QgGhHAAhhQhhAAhHgGQhOgGAAgJQAAgHBOgHQBHgGBhAAQAAhhAGhHQAGhOAIAAQAJAAAGBOQAFBHAABhQBhAABIAGQBOAHAAAHQAAAJhOAGQhIAGhhAAQAABhgFBHQgGBOgJAAQgIAAgGhOg");
	this.shape_28.setTransform(32.35,32.35);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AgOC3QgGhEAAhfQheAAhEgFQhNgHAAgIQAAgHBNgHQBEgFBeAAQAAheAGhFQAGhNAIAAQAJAAAFBNQAFBFABBeQBfAABEAFQBNAHAAAHQAAAIhNAHQhEAFhfAAQgBBfgFBEQgFBNgJAAQgIAAgGhNg");
	this.shape_29.setTransform(32.35,32.35);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgOCzQgFhEAAhbQhcgBhDgFQhJgGAAgIQAAgHBJgGQBDgGBcAAQAAhbAFhEQAGhJAIAAQAIAAAFBJQAGBEAABbQBcAABEAGQBJAGAAAHQAAAIhJAGQhEAFhcABQAABbgGBEQgFBJgIAAQgIAAgGhJg");
	this.shape_30.setTransform(32.35,32.35);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgNCtQgFhBgBhZQhZAAhAgFQhIgGAAgIQAAgHBIgGQBAgFBZAAQABhZAFhCQAGhHAHAAQAIAAAFBHQAFBCABBZQBZAABBAFQBIAGAAAHQAAAIhIAGQhBAFhZAAQgBBZgFBBQgFBIgIAAQgHAAgGhIg");
	this.shape_31.setTransform(32.375,32.375);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgNCoQgFg/AAhWQhXAAg+gGQhGgFAAgIQAAgHBGgGQA+gEBXAAQAAhXAFhAQAGhFAHAAQAIAAAFBFQAFBAABBXQBWAABAAEQBFAGAAAHQAAAIhFAFQhAAGhWAAQgBBWgFA/QgFBGgIAAQgHAAgGhGg");
	this.shape_32.setTransform(32.35,32.35);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AgMCjQgFg9AAhUQhUAAg9gFQhEgGAAgHQAAgHBEgFQA9gFBUAAQAAhUAFg9QAFhEAHAAQAHAAAFBEQAGA9AABUQBUAAA9AFQBEAFAAAHQAAAHhEAGQg9AFhUAAQAABUgGA9QgFBEgHAAQgHAAgFhEg");
	this.shape_33.setTransform(32.35,32.35);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AgMCeQgFg7AAhRQhRAAg7gGQhCgEAAgIQAAgGBCgFQA7gGBRABQAAhRAFg9QAFhBAHAAQAHAAAFBBQAFA9ABBRQBQgBA9AGQBBAFAAAGQAAAIhBAEQg9AGhQAAQgBBRgFA7QgFBCgHAAQgHAAgFhCg");
	this.shape_34.setTransform(32.35,32.35);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AgLCZQgFg5AAhPQhPAAg5gFQhAgFAAgHQAAgGBAgFQA5gFBPAAQAAhPAFg5QAFhAAGAAQAHAAAEBAQAGA5AABPQBPAAA6AFQA/AFAAAGQAAAHg/AFQg6AFhPAAQAABPgGA5QgEBAgHAAQgGAAgFhAg");
	this.shape_35.setTransform(32.35,32.35);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AgLCUQgEg3gBhMQhMgBg3gEQg+gFABgHQgBgGA+gFQA3gEBMgBQABhLAEg5QAFg8AGAAQAHAAAEA8QAFA5ABBLQBLABA4AEQA+AFgBAGQABAHg+AFQg4AEhLABQgBBMgFA3QgEA9gHAAQgGAAgFg9g");
	this.shape_36.setTransform(32.35,32.35);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFFF").s().p("AgKCPQgFg1gBhKQhIAAg2gFQg8gEAAgHQAAgFA8gFQA2gFBIAAQABhJAFg2QAEg8AGAAQAGAAAFA8QAEA2ABBJQBJAAA2AFQA8AFgBAFQABAHg8AEQg2AFhJAAQgBBKgEA1QgFA8gGgBQgGABgEg8g");
	this.shape_37.setTransform(32.35,32.35);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFFFFF").s().p("AgKCKQgEg0gBhGQhHgBgzgEQg5gFgBgGQABgFA5gFQAzgEBHgBQABhGAEg0QAFg5AFgBQAGABAEA5QAEA0ABBGQBHABA0AEQA6AFAAAFQAAAGg6AFQg0AEhHABQgBBGgEA0QgEA6gGAAQgFAAgFg6g");
	this.shape_38.setTransform(32.35,32.35);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FFFFFF").s().p("AgJCFQgFgxAAhFQhFgBgxgEQg3gEgBgGQABgFA3gEQAxgFBFAAQAAhEAFgyQADg3AGgBQAGABAEA3QAEAyABBEQBEAAAyAFQA3AEABAFQgBAGg3AEQgyAEhEABQgBBFgEAxQgEA3gGABQgGgBgDg3g");
	this.shape_39.setTransform(32.35,32.35);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFFFFF").s().p("AgJCAQgEgwgBhCQhCAAgvgEQg1gEAAgGQAAgFA1gEQAvgEBCAAQABhCAEgwQAEg1AFAAQAGAAAEA1QAEAwAABCQBCAAAwAEQA1AEAAAFQAAAGg1AEQgwAEhCAAQAABCgEAwQgEA1gGAAQgFAAgEg1g");
	this.shape_40.setTransform(32.35,32.35);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#FFFFFF").s().p("AgJB7QgDgugBhAQg/AAgugDQgzgFAAgFQAAgEAzgFQAugEA/AAQABg+ADgvQAEgzAFAAQAFAAAEAzQAEAvAAA+QBAAAAuAEQAzAFAAAEQAAAFgzAFQguADhAAAQAABAgEAuQgEAzgFAAQgFAAgEgzg");
	this.shape_41.setTransform(32.35,32.35);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#FFFFFF").s().p("AgIB2QgEgsgBg9Qg8AAgsgEQgxgDAAgGQAAgFAxgDQAsgEA8AAQABg8AEgtQAEgxAEAAQAFAAAEAxQAEAtAAA8QA8AAAtAEQAxADAAAFQAAAGgxADQgtAEg8AAQAAA9gEAsQgEAxgFAAQgEAAgEgxg");
	this.shape_42.setTransform(32.35,32.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_29}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_32}]},1).to({state:[{t:this.shape_33}]},1).to({state:[{t:this.shape_34}]},1).to({state:[{t:this.shape_35}]},1).to({state:[{t:this.shape_36}]},1).to({state:[{t:this.shape_37}]},1).to({state:[{t:this.shape_38}]},1).to({state:[{t:this.shape_39}]},1).to({state:[{t:this.shape_40}]},1).to({state:[{t:this.shape_41}]},1).to({state:[{t:this.shape_42}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,64.7,64.7);


(lib.etoile1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgMBaQgDghAAgtQgqAAgggDQgmgDABgGQgBgEAmgDQAggDAqgBQAAgtADghQAFgmAEABQAFgBADAmQADAhABAtQAvAAAiAEQAmADAAAEQAAAGgmADQgiADgvAAQgBAtgDAhQgDAmgFAAQgEAAgFgmg");
	this.shape.setTransform(30.35,30.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgNBgQgDgjAAgwQguAAghgDQgogEAAgGQAAgFAogDQAhgDAugBQAAgwADgjQAFgoAFAAQAEAAAEAoQAEAjABAwQAyAAAkAEQApADAAAFQAAAGgpAEQgkADgyAAQgBAwgEAjQgEApgEAAQgFAAgFgpg");
	this.shape_1.setTransform(30.35,30.35);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgNBmQgEglAAgzQgwAAglgEQgqgEAAgGQAAgEAqgEQAlgEAwgBQAAgzAEgmQAEgqAGAAQAEAAAEAqQAFAmAAAzQA1AAAnAFQArAEAAAEQAAAGgrAEQgnAEg1AAQAAAzgFAlQgEArgEAAQgGAAgEgrg");
	this.shape_2.setTransform(30.35,30.35);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgOBtQgEgnAAg3Qg0AAglgEQgugEAAgHQAAgFAugEQAlgEA0gBQAAg2AEgnQAEguAHAAQAFAAAEAuQAEAnABA2QA5AAApAFQAtAEAAAFQAAAHgtAEQgpAEg5AAQgBA3gEAnQgEAtgFAAQgHAAgEgtg");
	this.shape_3.setTransform(30.35,30.35);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgPBzQgEgqgBg5Qg2gBgogEQgvgEAAgHQAAgFAvgFQAogDA2gCQABg5AEgqQAFgvAGAAQAGAAAEAvQAFAqAAA5QA8ABAsAEQAwAFAAAFQAAAHgwAEQgsAEg8ABQAAA5gFAqQgEAwgGAAQgGAAgFgwg");
	this.shape_4.setTransform(30.35,30.35);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgPB5QgFgsgBg8Qg5gBgqgEQgygFAAgHQAAgFAygGQAqgEA5AAQABg8AFgtQAFgyAGAAQAGAAAFAyQAEAtABA8QA/AAAuAEQAyAGABAFQgBAHgyAFQguAEg/ABQgBA8gEAsQgFAygGABQgGgBgFgyg");
	this.shape_5.setTransform(30.35,30.35);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgQCAQgFgvgBg/Qg7gBgtgFQg1gEAAgIQAAgGA1gFQAtgEA7gBQABg/AFgvQAFg1AHAAQAGAAAFA1QAFAvAAA/QBDAAAxAFQA1AFAAAGQAAAIg1AEQgxAFhDABQAAA/gFAvQgFA1gGAAQgHAAgFg1g");
	this.shape_6.setTransform(30.35,30.35);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgRCGQgFgxgBhCQg/gBgugFQg4gFAAgIQAAgGA4gGQAugEA/gBQABhCAFgxQAGg4AGAAQAHAAAGA4QAFAxAABCQBGAAAzAFQA3AGAAAGQAAAIg3AFQgzAFhGABQAABCgFAxQgGA3gHAAQgGAAgGg3g");
	this.shape_7.setTransform(30.35,30.35);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgSCMQgFgzgBhFQhCgCgxgEQg6gGAAgIQAAgGA6gHQAygEBBAAQABhHAFgzQAGg6AHAAQAIAAAFA6QAFAzABBGQBJABA1AEQA6AHAAAGQAAAIg6AGQg1AFhJABQgBBFgFAzQgFA6gIAAQgHAAgGg6g");
	this.shape_8.setTransform(30.35,30.35);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgTCSQgFg1AAhJQhFAAg0gGQg8gFAAgJQAAgHA8gGQA0gFBEAAQABhKAFg1QAGg8AIAAQAIAAAFA8QAGA1AABKQBMgBA4AGQA9AGAAAHQAAAJg9AFQg4AGhMAAQAABJgGA1QgFA9gIAAQgIAAgGg9g");
	this.shape_9.setTransform(30.35,30.35);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgUCZQgFg4AAhMQhJgBg1gFQg/gGAAgIQAAgIA/gHQA1gEBIgBQABhNAFg3QAGg/AJAAQAHAAAHA/QAFA3ABBMQBPABA7AFQA+AHABAIQgBAIg+AGQg7AFhPABQgBBMgFA4QgHA+gHABQgJgBgGg+g");
	this.shape_10.setTransform(30.35,30.35);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgVCeQgGg5AAhPQhLgBg4gGQhCgGABgIQgBgJBCgGQA4gGBLAAQAAhQAGg6QAHhCAIABQAJgBAGBCQAGA6AABPQBUABA7AGQBDAGAAAJQAAAIhDAGQg7AHhUAAQAABPgGA5QgGBDgJAAQgIAAgHhDg");
	this.shape_11.setTransform(30.35,30.35);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgWCkQgFg7gBhSQhOgBg6gGQhEgHAAgIQAAgJBEgHQA6gFBOgBQABhSAFg9QAHhEAJAAQAJAAAGBEQAHA9AABSQBWAAA+AGQBFAHAAAJQAAAIhFAHQg+AGhWABQAABSgHA7QgGBFgJAAQgJAAgHhFg");
	this.shape_12.setTransform(30.35,30.35);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgXCrQgFg+gBhVQhRgBg8gGQhHgHAAgJQAAgJBHgHQA8gGBQgBQAChVAFg/QAIhHAJAAQAJAAAHBHQAGA+ABBWQBZAABBAHQBHAHAAAJQAAAJhHAHQhBAGhZABQgBBVgGA+QgHBHgJAAQgJAAgIhHg");
	this.shape_13.setTransform(30.35,30.35);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgYCxQgFhAgBhZQhUgBg+gFQhKgHABgKQgBgJBKgIQA+gFBTgCQAChYAFhBQAIhKAKABQAJgBAHBKQAHBAABBZQBcABBDAGQBJAIABAJQgBAKhJAHQhDAGhcAAQgBBZgHBAQgHBJgJABQgKgBgIhJg");
	this.shape_14.setTransform(30.35,30.35);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgYC3QgGhCgBhbQhXgChBgGQhLgHAAgKQAAgKBLgHQBBgHBWgBQAChbAGhEQAIhLAKAAQAJAAAIBLQAGBEABBbQBgAABFAIQBNAHAAAKQAAAKhNAHQhFAHhgABQgBBbgGBCQgIBNgJAAQgKAAgIhNg");
	this.shape_15.setTransform(30.35,30.35);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AgZC+QgGhFgBheQhagChCgGQhPgIAAgKQAAgKBPgIQBCgGBZgBQAChfAGhFQAIhPALAAQAJAAAIBPQAGBFACBfQBiAABJAHQBPAIAAAKQAAAKhPAIQhJAGhiACQgCBegGBFQgIBPgJAAQgLAAgIhPg");
	this.shape_16.setTransform(30.35,30.35);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgaDEQgHhHAAhhQhdgChFgHQhRgHAAgLQAAgLBRgHQBFgHBdgBQAAhiAHhIQAJhRAKAAQAKAAAIBRQAHBIABBiQBmAABLAIQBRAHAAALQAAALhRAHQhLAIhmABQgBBhgHBHQgIBRgKAAQgKAAgJhRg");
	this.shape_17.setTransform(30.35,30.35);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AgbDKQgHhKAAhkQhggBhHgHQhUgIAAgLQAAgLBUgIQBHgHBfgBQABhlAHhKQAIhUAMAAQAKAAAIBUQAIBKABBlQBpAABNAIQBUAIAAALQAAALhUAIQhNAHhpABQgBBkgIBKQgIBUgKAAQgMAAgIhUg");
	this.shape_18.setTransform(30.35,30.35);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgbDRQgIhNAAhnQhjgBhJgIQhXgIAAgLQAAgLBXgJQBJgGBigBQABhpAIhMQAIhXAMAAQAKAAAJBXQAIBMAABoQBtAABQAIQBVAJAAALQAAALhVAIQhQAIhtABQAABngIBNQgJBVgKAAQgMAAgIhVg");
	this.shape_19.setTransform(30.35,30.35);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgdDXQgHhPAAhqQhmgChLgHQhagIAAgMQAAgLBagKQBLgGBlgBQABhsAHhOQAKhaAMAAQALAAAIBaQAIBOABBrQBwABBSAHQBYAKAAALQAAAMhYAIQhSAIhwABQgBBqgIBPQgIBYgLAAQgMAAgKhYg");
	this.shape_20.setTransform(30.35,30.35);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AgbDRQgIhNAAhnQhjgBhJgIQhXgIAAgLQAAgLBXgJQBJgGBigBQABhpAIhMQAIhXAMAAQAKAAAIBXQAJBMAABoQBtAABQAIQBWAJAAALQAAALhWAIQhQAIhtABQAABngJBNQgIBWgKAAQgMAAgIhWg");
	this.shape_21.setTransform(30.35,30.35);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AgbDKQgHhJAAhkQhhgChHgHQhTgIAAgLQAAgLBTgIQBHgHBggBQABhlAHhLQAIhTAMAAQAKAAAIBTQAIBLABBlQBqAABMAIQBUAIABALQgBALhUAIQhMAIhqABQgBBkgIBJQgIBUgKABQgMgBgIhUg");
	this.shape_22.setTransform(30.35,30.35);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgaDFQgHhIAAhhQhegChEgGQhSgJAAgKQAAgKBSgJQBEgGBdgBQABhjAHhHQAIhSALAAQAKAAAIBSQAIBIABBiQBmAABLAHQBSAJAAAKQAAAKhSAJQhLAGhmACQgBBhgIBIQgIBSgKAAQgLAAgIhSg");
	this.shape_23.setTransform(30.35,30.35);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AgZC/QgHhFgBhfQhagChDgGQhPgIAAgKQAAgKBPgIQBEgGBZgBQABhgAHhGQAIhPALAAQAJAAAIBPQAHBGABBfQBjABBJAHQBPAIAAAKQAAAKhPAIQhJAHhjABQgBBfgHBFQgIBPgJAAQgLAAgIhPg");
	this.shape_24.setTransform(30.35,30.35);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AgYC5QgHhDgBhcQhXgBhBgHQhMgHAAgKQAAgKBMgHQBBgHBXgBQABhcAHhEQAHhMALAAQAJAAAIBMQAGBEABBcQBhAABGAIQBMAHABAKQgBAKhMAHQhGAHhhABQgBBcgGBDQgIBMgJABQgLgBgHhMg");
	this.shape_25.setTransform(30.35,30.35);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AgYCzQgGhBgBhZQhUgBg/gGQhKgHAAgKQAAgJBKgIQA/gGBUgBQABhaAGhBQAIhKAKAAQAJAAAHBKQAHBBABBaQBdAABEAHQBKAIAAAJQAAAKhKAHQhEAGhdABQgBBZgHBBQgHBKgJAAQgKAAgIhKg");
	this.shape_26.setTransform(30.35,30.35);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AgXCtQgGg/gBhWQhRgBg9gGQhIgHAAgJQAAgKBIgGQA9gGBRgBQABhXAGg/QAIhIAJAAQAJAAAHBIQAGBAABBVQBbABBBAHQBIAGAAAKQAAAJhIAHQhBAHhbAAQgBBWgGA/QgHBIgJAAQgJAAgIhIg");
	this.shape_27.setTransform(30.35,30.35);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgWCnQgGg9gBhTQhOgBg7gFQhFgHgBgJQABgJBFgHQA7gFBOgBQABhUAGg9QAHhFAJgBQAJABAHBFQAFA9ACBTQBWABBAAGQBGAHAAAJQAAAJhGAHQhAAFhWABQgCBTgFA9QgHBGgJAAQgJAAgHhGg");
	this.shape_28.setTransform(30.35,30.35);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AgVChQgGg6AAhRQhMgBg5gFQhDgHAAgIQAAgIBDgIQA5gEBMgCQAAhQAGg7QAGhDAJAAQAJAAAGBDQAGA7ABBQQBUABA9AFQBDAIAAAIQAAAIhDAHQg9AFhUABQgBBRgGA6QgGBDgJAAQgJAAgGhDg");
	this.shape_29.setTransform(30.35,30.35);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgVCbQgFg4AAhOQhKAAg2gGQhBgGAAgIQAAgJBBgGQA2gFBKgBQAAhNAFg5QAHhBAJAAQAHAAAHBBQAFA4ABBOQBRAAA7AGQBAAGAAAJQAAAIhAAGQg7AGhRAAQgBBOgFA4QgHBAgHAAQgJAAgHhAg");
	this.shape_30.setTransform(30.35,30.35);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgUCVQgFg2AAhKQhHgBg1gGQg9gFgBgJQABgHA9gGQA1gFBHgBQABhLAEg3QAHg9AIgBQAHABAHA9QAFA3AABLQBPAAA4AGQA/AGgBAHQABAJg/AFQg4AGhPABQAABKgFA2QgHA/gHgBQgIABgHg/g");
	this.shape_31.setTransform(30.35,30.35);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgTCQQgEg0gBhIQhEgBgygFQg8gGAAgIQAAgHA8gGQAygEBEgBQABhIAEg0QAHg8AHAAQAIAAAFA8QAGA0AABIQBLAAA3AFQA7AGAAAHQAAAIg7AGQg3AFhLABQAABIgGA0QgFA7gIAAQgHAAgHg7g");
	this.shape_32.setTransform(30.35,30.35);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AgSCJQgEgygBhEQhBAAgxgGQg5gFAAgIQAAgGA5gGQAxgFBAAAQAChFAEgzQAGg5AHAAQAHAAAGA5QAFAzAABFQBJgBAzAGQA5AGAAAGQAAAIg5AFQgzAGhJAAQAABEgFAyQgGA5gHAAQgHAAgGg5g");
	this.shape_33.setTransform(30.35,30.35);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AgRCDQgEgvgBhBQg+gBgvgFQg2gFAAgIQAAgGA2gGQAvgEA9AAQAChCAEgxQAGg2AHAAQAGAAAGA2QAFAxAABCQBFAAAxAEQA3AGAAAGQAAAIg3AFQgxAFhFABQAABBgFAvQgGA3gGAAQgHAAgGg3g");
	this.shape_34.setTransform(30.35,30.35);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AgQB+QgFguAAg+Qg8gCgrgEQg1gEAAgIQAAgGA1gFQAsgEA6AAQABhAAFgtQAFg1AHAAQAGAAAFA1QAFAuAAA+QBCABAwAEQA0AFAAAGQAAAIg0AEQgwAFhCABQAAA+gFAuQgFA0gGAAQgHAAgFg0g");
	this.shape_35.setTransform(30.35,30.35);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AgPB3QgEgqgBg8Qg4gBgrgEQgxgFAAgHQAAgFAxgGQArgEA4AAQABg8AEgsQAFgxAGAAQAGAAAEAxQAFAsABA8QA/AAAsAEQAzAGAAAFQAAAHgzAFQgsAEg/ABQgBA8gFAqQgEAzgGAAQgGAAgFgzg");
	this.shape_36.setTransform(30.35,30.35);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFFF").s().p("AgPBxQgDgpgBg4Qg2gBgogEQgvgEAAgHQAAgFAvgFQAogDA2gBQABg5ADgqQAFgvAGAAQAGAAAEAvQAFAqAAA5QA7AAArAEQAwAFAAAFQAAAHgwAEQgrAEg7ABQAAA4gFApQgEAwgGAAQgGAAgFgwg");
	this.shape_37.setTransform(30.35,30.35);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFFFFF").s().p("AgOBsQgEgnAAg2QgzgBgmgDQgsgEAAgHQAAgFAsgEQAmgEAzgBQAAg2AEgnQAFgsAGAAQAFAAAEAsQAEAnABA2QA4ABApAEQAtAEAAAFQAAAHgtAEQgpADg4ABQgBA2gEAnQgEAtgFAAQgGAAgFgtg");
	this.shape_38.setTransform(30.35,30.35);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FFFFFF").s().p("AgNBmQgEglAAgzQgwAAgkgEQgqgEAAgGQAAgEAqgEQAkgEAwgBQAAgzAEglQAEgqAGAAQAEAAAEAqQAFAlAAAzQA1AAAnAFQArAEAAAEQAAAGgrAEQgnAEg1AAQAAAzgFAlQgEArgEAAQgGAAgEgrg");
	this.shape_39.setTransform(30.35,30.35);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFFFFF").s().p("AgNBgQgDgjAAgwQguAAghgDQgogEAAgGQAAgFAogDQAhgDAugBQAAgwADgjQAFgoAFAAQAFAAADAoQAEAjABAwQAxAAAlAEQAoADAAAFQAAAGgoAEQglADgxAAQgBAwgEAjQgDAogFAAQgFAAgFgog");
	this.shape_40.setTransform(30.35,30.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},1).to({state:[{t:this.shape_25}]},1).to({state:[{t:this.shape_26}]},1).to({state:[{t:this.shape_27}]},1).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_29}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_32}]},1).to({state:[{t:this.shape_33}]},1).to({state:[{t:this.shape_34}]},1).to({state:[{t:this.shape_35}]},1).to({state:[{t:this.shape_36}]},1).to({state:[{t:this.shape_37}]},1).to({state:[{t:this.shape_38}]},1).to({state:[{t:this.shape_39}]},1).to({state:[{t:this.shape_40}]},1).to({state:[{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,60.7,60.7);


(lib.Path_17 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FCE5A1").ss(2,1,1).p("A4NhQQXnFdY0ln");
	this.shape.setTransform(156,10.1268);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Path_17, new cjs.Rectangle(0,0,312,20.3), null);


(lib.Path_5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#EFDA95").ss(3.3,1,1).p("APjvxQqAG3nLNmQkOH9i+CrQirCCkDmk");
	this.shape.setTransform(101.15,102.6864);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Path_5, new cjs.Rectangle(0.1,0.1,202.20000000000002,205.20000000000002), null);


(lib.Path_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#F0DF9D").ss(3,1,1).p("AwKveQNIJYGtL3QD5IIDJBkQDwAUBulU");
	this.shape.setTransform(105,100.553);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Path_4, new cjs.Rectangle(0,0,210,201.1), null);


(lib.CompoundPath_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#174E78").ss(2.3,1,1).p("AgdkNIBZCqIkhKTILPAUIGkNSAA82VIhZSIIywLFIPoB4IowNmAA8hjISSIbIrkCM");
	this.shape.setTransform(124.15,144.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.CompoundPath_2, new cjs.Rectangle(0.1,0,248.20000000000002,288.2), null);


(lib.CompoundPath_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#D1F8F8").ss(2,1,1).p("AgdtvIErLaAh3EiIlUEsAg7HMIAoGkAgdHCIHpAU");
	this.shape.setTransform(47,89);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.CompoundPath_1, new cjs.Rectangle(0,0,94,178), null);


(lib.CompoundPath_0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#31627C").ss(1.7,1,1).p("AiuFeIloB4AAFKKIk/C+AiuFeICzEsIEiC0AEnFKIDwCMAAFKKIEilAAiuFeIHVgUAgEtHIiqSl");
	this.shape.setTransform(54.4,84.85);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.CompoundPath_0, new cjs.Rectangle(-0.1,-0.1,109,170), null);


(lib.CompoundPath = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#E2FFFF").ss(2.6,1,1).p("AH5rjIBkjcApcN6IOXBG");
	this.shape.setTransform(61.8,97.25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.CompoundPath, new cjs.Rectangle(0.1,0,123.5,194.5), null);


(lib.ecran_ordinateur = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {eteint:0,jour:1,pluie:2,crepuscule:3,nuit:4};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		var _this = this;
		/*
		Arrêter un clip/une vidéo
		Permet d’arrêter la vidéo ou le clip spécifié.
		*/
		_this.stop();
		
		createjs.Sound.stop();
	}
	this.frame_1 = function() {
		var _this = this;
		/*
		Arrêter un clip/une vidéo
		Permet d’arrêter la vidéo ou le clip spécifié.
		*/
		_this.stop();
		
		createjs.Sound.stop();
	}
	this.frame_2 = function() {
		var _this = this;
		/*
		Arrêter un clip/une vidéo
		Permet d’arrêter la vidéo ou le clip spécifié.
		*/
		_this.stop();
		
		createjs.Sound.stop();
		playSound("FinalFantasyXIVPreludeRebirthFinalFantasyXIVOST");
	}
	this.frame_3 = function() {
		var _this = this;
		/*
		Arrêter un clip/une vidéo
		Permet d’arrêter la vidéo ou le clip spécifié.
		*/
		_this.stop();
		
		createjs.Sound.stop();
	}
	this.frame_4 = function() {
		var _this = this;
		/*
		Arrêter un clip/une vidéo
		Permet d’arrêter la vidéo ou le clip spécifié.
		*/
		_this.stop();
		
		createjs.Sound.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1).call(this.frame_2).wait(1).call(this.frame_3).wait(1).call(this.frame_4).wait(1));

	// images_ecran (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("Eg84As1MAAAhZpMB5xAAAMAAABZpg");
	var mask_graphics_1 = new cjs.Graphics().p("Eg84As1MAAAhZpMB5xAAAMAAABZpg");
	var mask_graphics_2 = new cjs.Graphics().p("Eg84As1MAAAhZpMB5xAAAMAAABZpg");
	var mask_graphics_3 = new cjs.Graphics().p("Eg84As1MAAAhZpMB5xAAAMAAABZpg");
	var mask_graphics_4 = new cjs.Graphics().p("Eg84As1MAAAhZpMB5xAAAMAAABZpg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:389.65,y:286.9}).wait(1).to({graphics:mask_graphics_1,x:389.65,y:286.9}).wait(1).to({graphics:mask_graphics_2,x:389.65,y:286.9}).wait(1).to({graphics:mask_graphics_3,x:389.65,y:286.9}).wait(1).to({graphics:mask_graphics_4,x:389.65,y:286.9}).wait(1));

	// images
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("Eg84As1MAAAhZpMB5xAAAMAAABZpg");
	this.shape.setTransform(389.65,286.9);

	this.instance = new lib.ffxiv_26112026_233038_080();
	this.instance.setTransform(-323,-3,0.4211,0.4211);

	this.instance_1 = new lib.ffxiv_26112026_234657_533();
	this.instance_1.setTransform(-328,0,0.4191,0.4191);

	this.instance_2 = new lib.ffxiv_27112026_000048_285();
	this.instance_2.setTransform(-330,0,0.4257,0.4257);

	this.instance_3 = new lib.ffxiv_26112026_232406_167();
	this.instance_3.setTransform(-326,0,0.4162,0.4162);

	var maskedShapeInstanceList = [this.shape,this.instance,this.instance_1,this.instance_2,this.instance_3];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,779.3,573.8);


(lib.btn_ordi = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgZAfQgLgKAAgQQAAgWAUgKQAFgCABAEQABAEgDACQgPAHAAARQgBALAJAJQAJAIAKAAQAMAAAIgIQAIgJAAgLQAAgRgPgHQgEgCACgEQACgEAEACQAUAKAAAWQAAAQgLAKQgLALgPAAQgPAAgKgLgAgEgIIAAgcQABgFADAAQAFAAgBAFIAAAcQABAEgFAAQgDAAgBgEg");
	this.shape.setTransform(7.85,7.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D1D1D1").s().p("Ag2A4QgYgXAAghQAAggAYgWQAWgYAgAAQAhAAAXAYQAXAWgBAgQABAhgXAXQgXAXghgBQggABgWgXg");
	this.shape_1.setTransform(7.85,7.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,15.7,15.7);


(lib.randoline_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.randoline();
	this.instance.setTransform(0,0,0.3438,0.3438);

	this.randoline_bouton = new lib.randoline_halo();
	this.randoline_bouton.name = "randoline_bouton";
	this.randoline_bouton.setTransform(520.2,693.4,1,1,0,0,0,540.2,720.4);
	this.randoline_bouton.shadow = new cjs.Shadow("rgba(255,255,255,1)",0,0,91);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.randoline_bouton}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-116,-123,1276,1636);


(lib.porte_gauche = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_79 = function() {
		/* Arrêter la lecture à partir de cette image
		Le scénario arrête/met en pause la lecture à partir de cette image lorsque vous insérez ce code.
		Vous pouvez également utiliser ce code pour arrêter/mettre en pause le scénario des clips.
		*/
		
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(79).call(this.frame_79).wait(1));

	// Calque_1
	this.instance = new lib.portesai("synched",0);
	this.instance.setTransform(209.65,233.55,0.7506,0.6525,0,0,0,279.2,357.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:278.9,regY:358.3,x:204.1,y:233.8},0).wait(1).to({x:198.7},0).wait(1).to({x:193.3},0).wait(1).to({x:187.95},0).wait(1).to({x:182.55},0).wait(1).to({x:177.15},0).wait(1).to({x:171.8},0).wait(1).to({x:166.4},0).wait(1).to({x:161},0).wait(1).to({x:155.6},0).wait(1).to({x:150.25},0).wait(1).to({x:144.85},0).wait(1).to({x:139.45},0).wait(1).to({x:134.1},0).wait(1).to({x:128.7},0).wait(1).to({x:123.3},0).wait(1).to({x:117.95},0).wait(1).to({x:112.55},0).wait(1).to({x:107.15},0).wait(1).to({x:101.75},0).wait(1).to({x:96.4},0).wait(1).to({x:91},0).wait(1).to({x:85.6},0).wait(1).to({x:80.25},0).wait(1).to({x:74.85},0).wait(1).to({x:69.45},0).wait(1).to({x:64.1},0).wait(1).to({x:58.7},0).wait(1).to({x:53.3},0).wait(1).to({x:47.95},0).wait(1).to({x:42.55},0).wait(1).to({x:37.15},0).wait(1).to({x:31.75},0).wait(1).to({x:26.4},0).wait(1).to({x:21},0).wait(1).to({x:15.6},0).wait(1).to({x:10.25},0).wait(1).to({x:4.85},0).wait(1).to({x:-0.55},0).wait(1).to({x:-5.9},0).wait(1).to({x:-11.3},0).wait(1).to({x:-16.7},0).wait(1).to({x:-22.1},0).wait(1).to({x:-27.45},0).wait(1).to({x:-32.85},0).wait(1).to({x:-38.25},0).wait(1).to({x:-43.6},0).wait(1).to({x:-49},0).wait(1).to({x:-54.4},0).wait(1).to({x:-59.75},0).wait(1).to({x:-65.15},0).wait(1).to({x:-70.55},0).wait(1).to({x:-75.9},0).wait(1).to({x:-81.3},0).wait(1).to({x:-86.7},0).wait(1).to({x:-92.1},0).wait(1).to({x:-97.45},0).wait(1).to({x:-102.85},0).wait(1).to({x:-108.25},0).wait(1).to({x:-113.6},0).wait(1).to({x:-119},0).wait(1).to({x:-124.4},0).wait(1).to({x:-129.75},0).wait(1).to({x:-135.15},0).wait(1).to({x:-140.55},0).wait(1).to({x:-145.95},0).wait(1).to({x:-151.3},0).wait(1).to({x:-156.7},0).wait(1).to({x:-162.1},0).wait(1).to({x:-167.45},0).wait(1).to({x:-172.85},0).wait(1).to({x:-178.25},0).wait(1).to({x:-183.6},0).wait(1).to({x:-189},0).wait(1).to({x:-194.4},0).wait(1).to({x:-199.75},0).wait(1).to({x:-205.15},0).wait(1).to({x:-210.55},0).wait(1).to({x:-215.95},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-425.3,0,844.1,467.6);


(lib.porte_droite = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_79 = function() {
		/* Arrêter la lecture à partir de cette image
		Le scénario arrête/met en pause la lecture à partir de cette image lorsque vous insérez ce code.
		Vous pouvez également utiliser ce code pour arrêter/mettre en pause le scénario des clips.
		*/
		
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(79).call(this.frame_79).wait(1));

	// Calque_1
	this.instance = new lib.portesai("synched",0);
	this.instance.setTransform(209.65,233.55,0.7506,0.6525,0,0,0,279.2,357.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:278.9,regY:358.3,x:214.75,y:233.8},0).wait(1).to({x:220.1},0).wait(1).to({x:225.4},0).wait(1).to({x:230.75},0).wait(1).to({x:236.05},0).wait(1).to({x:241.4},0).wait(1).to({x:246.75},0).wait(1).to({x:252.05},0).wait(1).to({x:257.4},0).wait(1).to({x:262.7},0).wait(1).to({x:268.05},0).wait(1).to({x:273.4},0).wait(1).to({x:278.7},0).wait(1).to({x:284.05},0).wait(1).to({x:289.4},0).wait(1).to({x:294.7},0).wait(1).to({x:300.05},0).wait(1).to({x:305.35},0).wait(1).to({x:310.7},0).wait(1).to({x:316.05},0).wait(1).to({x:321.35},0).wait(1).to({x:326.7},0).wait(1).to({x:332},0).wait(1).to({x:337.35},0).wait(1).to({x:342.7},0).wait(1).to({x:348},0).wait(1).to({x:353.35},0).wait(1).to({x:358.65},0).wait(1).to({x:364},0).wait(1).to({x:369.35},0).wait(1).to({x:374.65},0).wait(1).to({x:380},0).wait(1).to({x:385.3},0).wait(1).to({x:390.65},0).wait(1).to({x:396},0).wait(1).to({x:401.3},0).wait(1).to({x:406.65},0).wait(1).to({x:412},0).wait(1).to({x:417.3},0).wait(1).to({x:422.65},0).wait(1).to({x:427.95},0).wait(1).to({x:433.3},0).wait(1).to({x:438.65},0).wait(1).to({x:443.95},0).wait(1).to({x:449.3},0).wait(1).to({x:454.6},0).wait(1).to({x:459.95},0).wait(1).to({x:465.3},0).wait(1).to({x:470.6},0).wait(1).to({x:475.95},0).wait(1).to({x:481.25},0).wait(1).to({x:486.6},0).wait(1).to({x:491.95},0).wait(1).to({x:497.25},0).wait(1).to({x:502.6},0).wait(1).to({x:507.9},0).wait(1).to({x:513.25},0).wait(1).to({x:518.6},0).wait(1).to({x:523.9},0).wait(1).to({x:529.25},0).wait(1).to({x:534.55},0).wait(1).to({x:539.9},0).wait(1).to({x:545.25},0).wait(1).to({x:550.55},0).wait(1).to({x:555.9},0).wait(1).to({x:561.25},0).wait(1).to({x:566.55},0).wait(1).to({x:571.9},0).wait(1).to({x:577.2},0).wait(1).to({x:582.55},0).wait(1).to({x:587.9},0).wait(1).to({x:593.2},0).wait(1).to({x:598.55},0).wait(1).to({x:603.85},0).wait(1).to({x:609.2},0).wait(1).to({x:614.55},0).wait(1).to({x:619.85},0).wait(1).to({x:625.2},0).wait(1).to({x:630.5},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0.1,0,839.8,467.6);


(lib.plantesvg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// plante_svg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#86A86D").s().p("AiEAAQAJgqAUgiQAXglAggVQAjgXAqAAQAsAAAeAbQAdAZAHAqQAHAogQAkQgcBDhTAmQgeAPgrAKQgZAGg0AJQgRhVAQhJg");
	this.shape.setTransform(220.796,87.7745);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#769460").s().p("AgICyQg1gHgfgoQgWgcgHgpQgGgmAJgkQARhBA6gtQAWgRAegPQAUgKAlgPQAvBlAIBEQAHAvgKArQgLAugaAZQgeAdgqAAIgRgCg");
	this.shape_1.setTransform(167.758,313.0598);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#86A86D").s().p("Ag6DIQgigTgSgnQgSgnACgtQADhUA9hNQA0hCBQgqIAAAAQgeA2AkBPIAeA8QARAiADAcQAFAmgPAmQgPAmgdAYQgdAZgkAEIgQABQgbAAgWgMg");
	this.shape_2.setTransform(202.221,138.3831);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#A2C18C").s().p("Ah/CbQg3gPgmgjQgpgmgKg4QgMg4AcgtQAXgkAtgTQAogSAwAAQBkgBBqBEQApAaAuAoQAcAYA1AyQgDALgdAPQgNAIgtAUQg9AbgnANQg5ATgvAFQgRACgRAAQgmAAgkgJg");
	this.shape_3.setTransform(27.5076,130.8671);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#A2C18C").s().p("AgXBPQhHgugMgwQgHgdALgcQAMgdAYgQQAZgQAfABQAeABAXASQAeAWARAzQAdBUgNBZIgHAAQgpAAhRg2g");
	this.shape_4.setTransform(123.6937,107.4381);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#86A86D").s().p("AgwBXQglglgUgdQgagngBgnQgCgnAWgiQAXgjAjgPQAkgOAnAJQAoAKAaAdQAgAkAKBHQAQBzgpBxQg2gFhihhg");
	this.shape_5.setTransform(56.982,114.112);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#A2C18C").s().p("AgXB7QgjgBgYgVQgWgUgFghQgFgfANgcQAWg1BCgdQAmgQBQgNIAAAAQANBCgNA5QgSBJgyAgQgbARgeAAIgDAAg");
	this.shape_6.setTransform(125.9218,272.5276);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#A2C18C").s().p("AhzD/Qg1gegZg/QgYg8AMhAQALg5Ang3QAjgxA1goQAtghA+geQAngTBMgeQA3B+AAB5QAABEgUA8QgXBCgsAsQgvAwhDAOQgVAEgUAAQgtAAgmgVg");
	this.shape_7.setTransform(153.1887,134.2678);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#86A86D").s().p("AhHBpQgtgagNgoQgJgcAKgfQAJgdAWgXQAognBFgJQAqgFBPAIQACArgCAbQgEAogLAdQgMAkgZAaQgbAdgiAHQgNADgMAAQghAAghgSg");
	this.shape_8.setTransform(85.1632,175.139);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#769460").s().p("Agpg+QAXghATgOQAfgVAdAJQAdAIAOAfQANAZgDAfQgCAdgQAZQgdAvg+AYQgmAPhRAKQAQhmA5hUg");
	this.shape_9.setTransform(204.0781,32.5025);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#A2C18C").s().p("AglCrQgegUgVg5QgwiCAKiKQAygSA1APQA1APAnAqQAsAvANBJQAGAngGAkQgIAngWAcQgYAegnAJQgNADgMAAQgYAAgVgNg");
	this.shape_10.setTransform(186.3933,268.4568);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#A2C18C").s().p("AguCGQgVgMgNgYQgLgXgBgbQgCgmAYg7IATgvQALgbAFgVQAxAbAiAnQAoAvAFAzQADAdgJAbQgKAbgVATQgVASgdAEIgMABQgWAAgSgLg");
	this.shape_11.setTransform(190.6977,190.8444);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#86A86D").s().p("AgYCuQgpgOgXgkQgVghgCgrQgDgoANgpQALggAXgqIAqhJQAOAWAbAhIArA3QAxBDAFA6QACAkgPAgQgRAigeAPQgTAJgWAAQgRAAgTgHg");
	this.shape_12.setTransform(155.6972,265.3712);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#A2C18C").s().p("AivC9QhDgkgThBQgPg3AYg5QAWg4AwgmQBNg9CMgPQAegEBXgEQBJgFArgGIgrCHQgaBMgdAxQgkBAg1AqQg5AvhAALQgTADgSAAQgzAAgvgZg");
	this.shape_13.setTransform(144.9834,210.5662);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#A2C18C").s().p("ABnB7IhBgCQhQgDgugWQgegPgVgZQgWgbgEgeQgEgjAUghQAUgfAhgQQAggOAlADQAjACAgASQA8AhAhBIQAdA6AFBJQgbgFglgBg");
	this.shape_14.setTransform(176.0417,12.8993);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#769460").s().p("AC1DpIh5gMQhGgIgwgMQhAgQgvgcQg3gggigyQglg1gDg5QgChBApg6QApg4A/gYQA9gWBFAKQBCAKA5AmQBpBFA1CKQArByAACHQgwgNhGgIg");
	this.shape_15.setTransform(158.6929,76.133);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#BD8D6C").s().p("AqmC8QgcgHhdgdIiBgnQgIgCADgJQABgEADgBQADgCAEABIB8AsQBVAbA6AMQBVAQBCgJQAqgGAzgSQAdgKA7gaIHgjSQCFg6BHgXQB5goBkgBQBogBBfAtQBqAyAwBaIgVAAQgwhRhjgtQhZgphgABQhiABh3AnQhHAXiCA6IngDRQg8AbgeALQg0ASgsAGQgYADgYAAQg5AAhHgTg");
	this.shape_16.setTransform(135.2202,121.1239);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#BD8D6C").s().p("ACQH1QgNiMhQhZQgPgQgugpQgegZgQgPQgYgYgPgXQgsg/gBhXQgDg+AShCQAKggAIgZQANgpAGgWQAKgkACgdQACgxgRgqQgUgxgpgPIgGgDQgBAAgBgBQAAAAAAgBQgBAAABgBQAAgBAAAAQAAgBABgBQAAAAAAAAQAAgBABAAQAAAAABABIAEACQAwASAYAyQAWAtgEA0QgDA5gYBJIgSA5QgRA+ABA7QADBSAoA8QAOAVAYAXQAOANAdAaQAuAnARAUQBWBdAMCUg");
	this.shape_17.setTransform(201.4,68.7375);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#BD8D6C").s().p("AizOaQgBAAgBAAQAAAAAAgBQgBAAAAgBQAAgBAAgBIABgHQAKhGAAhcQABhHgGhyQgDhMgMiNQgOipgDhaQgFiQALh0QAVjDBJi4QBJi3B3idQAWgcAggCQAkgCAlAkIgcAAQgXgSgVACQgXABgSAWQh2CbhIC1QhIC1gUDBQgMByAGCQQADBXAOCrQALCLAEBOQAKDIgVCXQgCAIgHAAg");
	this.shape_18.setTransform(190.7242,207.6197);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#BD8D6C").s().p("ABLA/QgygIgngfQgngcgaguIgEgGQgCgEADgBQAFgDAEAIQAXAoApAbQAnAaAwAIQADABACADQADADgBADQgBAIgIAAg");
	this.shape_19.setTransform(73.0493,135.3202);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#BD8D6C").s().p("AjpD1QgCgEAJgFQCVhEBVhoQAWgaAXglQANgUAagvQAlhAAUgdQAigzAlggQAGgFAGAGQADADAAAEQgBAEgDACQgjAfghAxQgUAegjA9QgcAwgSAaQgvBDgxArQhVBKhyAsg");
	this.shape_20.setTransform(107.8826,146.424);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#BD8D6C").s().p("AA0EAIgCgEQhBhlgZiTQgRhcgEigQgBgEADgDQADgDADAAQAJABAAAIQAGCrAMBPQAXCTA+BhQAGAJgFADQgCACgDAAQgBAAAAAAQgBgBAAAAQAAAAgBgBQAAAAAAgBg");
	this.shape_21.setTransform(189.2149,170.775);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#BD8D6C").s().p("AjAEYQgGgEAHgIQAUgdAfgcQAWgTAmgbQAygkATgRQBJhCAyh0QAdhEAmiIQABgEADgBQADgCAEABQADABACADQACADgBAEQgmCJgeBGQgzB3hNBEQgKAKhMAzQhMA2gVAgQgBAKgDAAIgFgCg");
	this.shape_22.setTransform(151.744,237.1333);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#A2C18C").s().p("AgFENQgqgGgkggQghgdgUgsQgrhcARh7QAHgwARg7QALgkAYhFQALgBAaAUQANAJAkAgQAxAsAdAfQApArAYApQAdAxAJA0QAKA4gQAxQgSA1guAhQgoAcgrAAIgQgBg");
	this.shape_23.setTransform(359.7841,379.1795);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#A2C18C").s().p("AAqBkQglgDgpgiQhHg3gkhSQAfgaBqABQAnABAaAGQAjAIAVAVQAWAUAGAeQAFAdgLAbQgMAbgbAQQgXAOgZAAIgIAAg");
	this.shape_24.setTransform(325.589,74.99);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#769460").s().p("AgVB0QgvgWgcgWQglgegOgkQgOgjAJgnQAKgoAdgaQAdgZApgEQAogFAhATQAqAXAhBBQA2BpgCB3QgKACgLAAQg2AAhngxg");
	this.shape_25.setTransform(273.5385,81.6727);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#A2C18C").s().p("AgsCwQgkgMgXgjQgWgjAAgoQgBhIA+hDQAXgaAkgaQASgOAtgeQAxBHAOBLQAJApgGAnQgGArgWAhQgXAjgnAQQgYAKgWAAQgQAAgQgGg");
	this.shape_26.setTransform(328.8828,348.8648);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#A2C18C").s().p("AAOCBQgjgJghgaQgdgYgXgjQgTgdgQgnQgKgXgRgzIAAAAQBRgdBLAEQArADAkAOQApARAZAdQAcAfAHApQAGAsgWAiQgUAggoANQgWAIgWAAQgRAAgRgFg");
	this.shape_27.setTransform(359.9155,143.2562);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#769460").s().p("AhRELQg4ghgeg5Qgcg1gDhDQgDg7AShAQAOg2Afg+QATgmAphJQB4BABMBgQAqA3AWA7QAXBBgHA+QgIBDgsA0QguA2g/AKQgNADgNAAQguAAgugbg");
	this.shape_28.setTransform(343.0347,218.3537);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#A2C18C").s().p("AgcCJQgzgJgZgiQgSgYgBggQgBggAOgbQAYgyA/gfQAkgSBPgTQAgBTAAA2QAAAmgPAgQgRAkgdASQgdASgiAAQgOAAgOgDg");
	this.shape_29.setTransform(316.2681,199.5077);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#86A86D").s().p("AgyCkQg+gRgdgvQgTggACgpQACgmAVgiQAlg9BTgfQAfgMAqgIQAYgFA0gIQAOAyAGAkQAIAygEAoQgFAwgXAoQgZAqgnAUQgaAMggACIgIABQgZAAgZgHg");
	this.shape_30.setTransform(308.0418,291.3618);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#86A86D").s().p("AhbAdQgIhBAbgwQAPgaAYgQQAagSAcgBQAigBAVAVQAVAWgDAlQgDAYgSAjQgwBahRA/QgdhKgGgrg");
	this.shape_31.setTransform(316.1977,54.495);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#A2C18C").s().p("AgiCYQgbgSgSgzQgrhzALh8QAsgPAwANQAvAOAiAlQAoAsAKA/QAFAkgGAfQgGAkgUAYQgWAbgjAIQgLADgLAAQgVAAgTgNg");
	this.shape_32.setTransform(395.8775,245.1641);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#A2C18C").s().p("AAuBmQgZgCgXgNQgigTgngzIgdgoQgSgXgPgPQAxgdAygJQA+gKAuAXQAaANASAWQATAXAEAbQAFAbgMAaQgMAcgYANQgSAKgXAAIgHgBg");
	this.shape_33.setTransform(307.9985,90.7133);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#A2C18C").s().p("AATCoQgqgBghgaQgfgYgRgoQgPglgBgrQgBgiAIgvIAQhTIAAAAQAVAQAlAXIA5AlQBGAxAWA0QAOAhgEAkQgEAlgYAYQgbAcgsAAIgCAAg");
	this.shape_34.setTransform(339.0139,276.0254);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#86A86D").s().p("AhXE3QhZgPguhBQgng3AEhLQAEhHAmg8QBAhkCXhHQAegPBigoQBPggAvgZIAECoQABBggNBDQgRBVgqBEQguBLhFAmQg4Aeg9AAQgVAAgVgDg");
	this.shape_35.setTransform(290.4139,157.6063);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#86A86D").s().p("ABBCTQgkgDghgSQgygdg2hIIgrg6QgZgigWgVQBHgpBIgNQBXgPBFAiQAlASAZAfQAbAhAHAnQAHAngRAnQgRAngjATQgaAOggAAIgMgBg");
	this.shape_36.setTransform(367.1521,346.5411);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#A2C18C").s().p("ABsDzQg8gFg3gfQgwgbguguQgkgkgqg5IhHhgQgqg5gkgjQB2hFB3gUQBEgLA/AHQBGAHA5AcQA9AeArA0QAsA3ALBAQAMBBgcBAQgdBBg6AfQgrAXg1AAIgTgBg");
	this.shape_37.setTransform(372.6924,186.481);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#BD8D6C").s().p("ADFBqIgHgQQhWhUhWgwQhOgthNAAIAAgDIhLAAQABgHAGgBQA1gQA9ALQA8AKA7AiQArAZAwApQAUASA+A8IAKAGIgBAAQADADAAAEQAAAFgCACQgDADgEAAQgFAAgCgCg");
	this.shape_38.setTransform(328.625,127.913);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#BD8D6C").s().p("AGkULQgIAAgBgJQgMhhgshyQgbhFhAiEQgyhngXg4QgnhbgThMQgdh0ADh7QAEh7AkhyQAKgeAchJQAYg9AJgbQARgyAHgpQAMhDgEhSQgDg5gPhgQgRh1gRhQQgXhugehZQhPjriPhUQhYgzhhAPQhbANg0A9IgZAAQA0hIBmgUQBugVBjA6QCWBYBRDxQAeBaAXBvQARBRASB2QAOBgAEA8QAEBUgMBEQgIArgRAyQgLAggWA6QgaBCgMAkQgjBvgEB4QgEB5AdBxQATBKAmBaQAVAyA0BsIAAAAQBBCGAbBGQAtB0ALBjQABAEgDAEQgCADgEAAg");
	this.shape_39.setTransform(310.4042,238.1709);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#BD8D6C").s().p("AiLEHQgSieBOiRQBNiTCMhLIgBACQgFAFABADQACAEAIgEQiFBJhJCRQhKCPASCag");
	this.shape_40.setTransform(299.4804,92.4958);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#BD8D6C").s().p("AAzBDQhIgtgphLQgFgIAJgFQAIgFAFAJQAaAuANASQAXAhAeASIAMAFQAIADgCADQgDAFgGAAIgFgCg");
	this.shape_41.setTransform(344.4921,333.2721);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#BD8D6C").s().p("AgiCZQgEgBgCgDQgCgEABgEQAIgcAQgwQAWhDAIgjQANg6gFgvQgBgJAKgCQAEAAADADQADACABAEQAHBGgkBiQgRAygYA0IAAAPQAAAMgCAAIAAABg");
	this.shape_42.setTransform(327.216,176.8714);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#BD8D6C").s().p("AEmGGQhxgphTh9QgZglgvhVQgkhDgUggQgXglgzhEIjGkQQgFgIAIgGQADgCAEABQAEAAACAEIDGEPQA4BOATAdQAZApAfA7QAuBTAZAlQAsBBApAnQAtAsAxARIAIADQAFADgBADQgBACgFABIgDABIgCgBg");
	this.shape_43.setTransform(357.8803,192.7732);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#BD8D6C").s().p("AAXB6IgBgGQgkgrgMhAQgJgvAEhNQABgKAJAAQAKABAAAKQgEBVAEAkQAHBBAgAmQAIAKgEADQgDADgDAAQgBAAAAAAQAAgBgBAAQAAgBAAAAQgBgBAAgBg");
	this.shape_44.setTransform(329.84,252.725);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#BD8D6C").s().p("AgKBnQgFgBADgOQAVhNgVhlQgBgEACgEQACgDAEgBQAJgCACAJQAKAugCAuQgDAqgNAxIgCAJQgBAHgDAAg");
	this.shape_45.setTransform(334.3779,326.4393);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#86A86D").s().p("AAtC3QglgLgrghQgxgngZgTQgrgfgqgMQgygNgnARQBBhvBdg9QAzgiA3gPQA6gRA4AHQA7AIAwAjQAyAlAUA1QATAwgLA0QgKA0gkAmQgjAlg0AOQgZAHgYAAQgbAAgagJg");
	this.shape_46.setTransform(325.6151,107.9529);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#769460").s().p("AAKCHQhBgdg6hVIgshIQgbgtgUgaIBmgSQA6gJAqABQA0ADAtATQAxAVAdAmQAgApgBA0QAAA4gjAhQgeAdguAEIgRABQgiAAgggOg");
	this.shape_47.setTransform(344.7004,155.5343);

	this.instance = new lib.Path();
	this.instance.setTransform(253.95,207.5,1,1,0,0,0,111.5,88.7);
	this.instance.alpha = 0.5195;

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#FEAF87").s().p("AyNCUQgTiSgBiVMAlDAAAQgBCTgTCUg");
	this.shape_48.setTransform(246.725,161.825);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#B55C36").s().p("AhHN3QjeADjMhNQjThQiXiYQicibhjj2QAoBQCNBPQCaBWC7AgQDaAlDIg1QDqg+C0i0QDCjCBDnRQAijogFjCII9AAQApHChkGHQhnGRjhDhQiXCYjTBQQjEBKjUAAIgRAAg");
	this.shape_49.setTransform(253.9336,207.5306);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#C7714C").s().p("AkAKTQi/gliWhcQiLhVgWhOIgIgVQhSjdgekHQgekIAakVIbwAAQAFDCgiDpQhDHQjCDDQi6C6j0A7QhvAchzAAQhkAAhogVg");
	this.shape_50.setTransform(217.5597,186.7565);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#769460").s().p("AigCeQgOg0A6h/QAWgvAVgcQAdgmAkgOQAjgPAoAJQAoAJAZAdQAaAdAFAoQAFApgTAhQgXArg/AhQhmA3h1AAIgEAAg");
	this.shape_51.setTransform(243.9249,117.3035);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.instance},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,407.3,406.2);


(lib.personnage_ff = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.ff();

	this.instance_1 = new lib.personnage_ff_survol();
	this.instance_1.setTransform(324.9,531.55,1.0411,1.0411,0,0,0,324.9,531.5);
	this.instance_1.shadow = new cjs.Shadow("rgba(255,255,255,1)",0,0,91);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-109.3,-117.8,872,1301);


(lib.moon = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {moon:0,"moon":0,"moon":0,"moon":0};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1_copy
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("Au9O+QmNmMAAoyQAAoxGNmMQBBhCBIg4QFhkTHTAAQIyAAGMGNQGNGMAAIxQAAIymNGMQkhEhl4BPQiMAdiZAAQoxAAmMmNg");
	this.shape.setTransform(135.5,135.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(151));

	// Calque_1_copy_copy_copy_copy_copy_copy
	this.instance = new lib.Symbole1("synched",29);
	this.instance.setTransform(135.45,135.45,1.0011,1.0011,0,0,0,135.3,135.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.0764,scaleY:1.0764,x:135.5,y:135.5},139).to({scaleX:1.0824,scaleY:1.0824,x:135.45,y:135.45,startPosition:0},11).wait(1));

	// Calque_1_copy_copy_copy_copy_copy_copy
	this.instance_1 = new lib.Symbole1("synched",0);
	this.instance_1.setTransform(135.4,135.4,1.0016,1.0016,0,0,0,135.2,135.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.1649,scaleY:1.1649,x:135.5,y:135.5,startPosition:59},139).to({scaleX:1.1778,scaleY:1.1778,x:135.45,y:135.45,startPosition:28},11).wait(1));

	// Calque_1_copy_copy_copy_copy_copy_copy
	this.instance_2 = new lib.Symbole1("synched",0);
	this.instance_2.setTransform(135.4,135.4,1.0016,1.0016,0,0,0,135.2,135.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({scaleX:1.2419,scaleY:1.2419,x:135.45,y:135.45,startPosition:89},139).to({scaleX:1.261,scaleY:1.261,x:135.55,y:135.55,startPosition:28},11).wait(1));

	// Calque_1_copy_copy_copy_copy_copy
	this.instance_3 = new lib.Symbole1("synched",0);
	this.instance_3.setTransform(135.4,135.4,1.0016,1.0016,0,0,0,135.2,135.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:1.3124,scaleY:1.3124,x:135.5,y:135.5,startPosition:119},139).to({regX:135.1,regY:135.1,scaleX:1.3371,scaleY:1.3371,x:135.45,y:135.45,startPosition:28},11).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-45.2,-45.2,362.4,362.4);


(lib.lettre_n = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_29 = function() {
		/* Arrêter la lecture à partir de cette image
		Le scénario arrête/met en pause la lecture à partir de cette image lorsque vous insérez ce code.
		Vous pouvez également utiliser ce code pour arrêter/mettre en pause le scénario des clips.
		*/
		
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Calque_1
	this.instance = new lib.Interpoler11("synched",0);
	this.instance.setTransform(25.55,-78.1);

	this.instance_1 = new lib.Interpoler12("synched",0);
	this.instance_1.setTransform(25.55,30.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},29).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,y:30.15},29).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-108.8,51.1,169.7);


(lib.lettre_m = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_29 = function() {
		/* Arrêter la lecture à partir de cette image
		Le scénario arrête/met en pause la lecture à partir de cette image lorsque vous insérez ce code.
		Vous pouvez également utiliser ce code pour arrêter/mettre en pause le scénario des clips.
		*/
		
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Calque_1
	this.instance = new lib.Interpoler3("synched",0);
	this.instance.setTransform(30.8,-77.4);

	this.instance_1 = new lib.Interpoler4("synched",0);
	this.instance_1.setTransform(30.8,30.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},29).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,y:30.85},29).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-108.2,61.7,169.9);


(lib.lettre_l = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_29 = function() {
		/* Arrêter la lecture à partir de cette image
		Le scénario arrête/met en pause la lecture à partir de cette image lorsque vous insérez ce code.
		Vous pouvez également utiliser ce code pour arrêter/mettre en pause le scénario des clips.
		*/
		
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Calque_1
	this.instance = new lib.Interpoler7("synched",0);
	this.instance.setTransform(19.7,-57.25);

	this.instance_1 = new lib.Interpoler8("synched",0);
	this.instance_1.setTransform(19.65,50.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},29).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,x:19.65,y:50.95},29).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-108.2,39.4,210.10000000000002);


(lib.lettre_i = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_29 = function() {
		/* Arrêter la lecture à partir de cette image
		Le scénario arrête/met en pause la lecture à partir de cette image lorsque vous insérez ce code.
		Vous pouvez également utiliser ce code pour arrêter/mettre en pause le scénario des clips.
		*/
		
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Calque_1
	this.instance = new lib.Interpoler9("synched",0);
	this.instance.setTransform(19.6,133.15);

	this.instance_1 = new lib.Interpoler10("synched",0);
	this.instance_1.setTransform(19.6,40.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},29).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,y:40.95},29).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,39.2,174.2);


(lib.lettre_e_maj = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_29 = function() {
		/* Arrêter la lecture à partir de cette image
		Le scénario arrête/met en pause la lecture à partir de cette image lorsque vous insérez ce code.
		Vous pouvez également utiliser ce code pour arrêter/mettre en pause le scénario des clips.
		*/
		
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Calque_1
	this.instance = new lib.Interpoler13("synched",0);
	this.instance.setTransform(28.1,124);

	this.instance_1 = new lib.Interpoler14("synched",0);
	this.instance_1.setTransform(27.8,31.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},29).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,x:27.8,y:31.95},29).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.9,1.4,59.8,153.2);


(lib.lettre_e_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_29 = function() {
		/* Arrêter la lecture à partir de cette image
		Le scénario arrête/met en pause la lecture à partir de cette image lorsque vous insérez ce code.
		Vous pouvez également utiliser ce code pour arrêter/mettre en pause le scénario des clips.
		*/
		
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Calque_1
	this.instance = new lib.Interpoler5("synched",0);
	this.instance.setTransform(29.75,122.75);

	this.instance_1 = new lib.Interpoler6("synched",0);
	this.instance_1.setTransform(29.75,30.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},29).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,y:30.55},29).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,59.6,153.4);


(lib.lettre_E = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_29 = function() {
		/* Arrêter la lecture à partir de cette image
		Le scénario arrête/met en pause la lecture à partir de cette image lorsque vous insérez ce code.
		Vous pouvez également utiliser ce code pour arrêter/mettre en pause le scénario des clips.
		*/
		
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Calque_1
	this.instance = new lib.Interpoler1("synched",0);
	this.instance.setTransform(29.95,143.5);

	this.instance_1 = new lib.Interpoler2("synched",0);
	this.instance_1.setTransform(29.95,50.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},29).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,y:50.75},29).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,59.9,194.3);


(lib.fleur_rose2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.Symbole10();
	this.instance.setTransform(474.95,165.7,1,1,0,0,0,280.2,140.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({rotation:-6.7275,x:485.55,y:185.75},0).wait(1).to({rotation:-13.4549,x:496.25,y:205.7},0).wait(1).to({rotation:-20.1824,x:506.95,y:225.75},0).wait(1).to({rotation:-26.9099,x:517.65,y:245.7},0).wait(1).to({rotation:-33.6374,x:528.35,y:265.7},0).wait(1).to({rotation:-40.3648,x:539,y:285.75},0).wait(1).to({rotation:-47.0923,x:549.65,y:305.75},0).wait(1).to({rotation:-53.8198,x:560.35,y:325.75},0).wait(1).to({rotation:-60.5473,x:571.05,y:345.75},0).wait(1).to({rotation:-67.2747,x:581.7,y:365.75},0).wait(1).to({rotation:-74.0022,x:592.35,y:385.8},0).wait(1).to({rotation:-80.7297,x:603.05,y:405.8},0).wait(1).to({rotation:-87.4572,x:613.75,y:425.8},0).wait(1).to({rotation:-94.1846,x:624.45,y:445.8},0).wait(1).to({rotation:-100.9121,x:635.05,y:465.8},0).wait(1).to({rotation:-107.6396,x:645.75,y:485.85},0).wait(1).to({rotation:-114.3671,x:656.4,y:505.8},0).wait(1).to({rotation:-121.0945,x:667.1,y:525.85},0).wait(1).to({rotation:-127.822,x:677.8,y:545.85},0).wait(1).to({rotation:-119.1748,x:665.35,y:562.85},0).wait(1).to({rotation:-110.5275,x:653,y:579.9},0).wait(1).to({rotation:-101.8803,x:640.65,y:596.9},0).wait(1).to({rotation:-93.2331,x:628.3,y:613.9},0).wait(1).to({rotation:-84.5858,x:615.85,y:630.9},0).wait(1).to({rotation:-75.9386,x:603.5,y:647.9},0).wait(1).to({rotation:-67.2914,x:591.15,y:664.85},0).wait(1).to({rotation:-58.6442,x:578.7,y:681.95},0).wait(1).to({rotation:-49.9969,x:566.35,y:698.9},0).wait(1).to({rotation:-41.3497,x:553.95,y:715.95},0).wait(1).to({rotation:-32.7025,x:541.6,y:732.9},0).wait(1).to({rotation:-24.0552,x:529.2,y:749.95},0).wait(1).to({rotation:-15.408,x:516.85,y:766.95},0).wait(1).to({rotation:-6.7608,x:504.45,y:783.9},0).wait(1).to({rotation:1.8865,x:492.1,y:800.9},0).wait(1).to({rotation:10.5337,x:479.7,y:817.95},0).wait(1).to({rotation:19.1809,x:467.3,y:834.95},0).wait(1).to({rotation:27.8281,x:454.9,y:851.95},0).wait(1).to({rotation:36.4754,x:442.5,y:868.95},0).wait(1).to({rotation:45.1226,x:430.15,y:885.95},0).wait(1).to({rotation:37.6164,x:441,y:896.9},0).wait(1).to({rotation:30.1102,x:451.8,y:907.9},0).wait(1).to({rotation:22.6041,x:462.65,y:918.9},0).wait(1).to({rotation:15.0979,x:473.5,y:929.85},0).wait(1).to({rotation:7.5917,x:484.4,y:940.8},0).wait(1).to({rotation:0.0855,x:495.2,y:951.8},0).wait(1).to({rotation:-7.4207,x:506.05,y:962.8},0).wait(1).to({rotation:-14.9268,x:516.9,y:973.75},0).wait(1).to({rotation:-22.433,x:527.75,y:984.75},0).wait(1).to({rotation:-29.9392,x:538.55,y:995.65},0).wait(1).to({rotation:-37.4454,x:549.45,y:1006.65},0).wait(1).to({rotation:-44.9516,x:560.3,y:1017.6},0).wait(1).to({rotation:-52.4577,x:571.15,y:1028.6},0).wait(1).to({rotation:-59.9639,x:581.95,y:1039.55},0).wait(1).to({rotation:-67.4701,x:592.8,y:1050.5},0).wait(1).to({rotation:-74.9763,x:603.65,y:1061.5},0).wait(1).to({rotation:-82.4825,x:614.5,y:1072.4},0).wait(1).to({rotation:-89.9886,x:625.35,y:1083.4},0).wait(1).to({rotation:-97.4948,x:636.2,y:1094.35},0).wait(1).to({rotation:-105.001,x:647,y:1105.3},0).wait(1).to({rotation:-96.7509,x:633.8,y:1131.05},0).wait(1).to({rotation:-88.5009,x:620.55,y:1156.85},0).wait(1).to({rotation:-80.2508,x:607.25,y:1182.65},0).wait(1).to({rotation:-72.0008,x:594.05,y:1208.4},0).wait(1).to({rotation:-63.7507,x:580.8,y:1234.2},0).wait(1).to({rotation:-55.5007,x:567.5,y:1259.95},0).wait(1).to({rotation:-47.2506,x:554.25,y:1285.7},0).wait(1).to({rotation:-39.0006,x:541,y:1311.5},0).wait(1).to({rotation:-30.7505,x:527.7,y:1337.3},0).wait(1).to({rotation:-22.5004,x:514.4,y:1363.05},0).wait(1).to({rotation:-14.2504,x:501.2,y:1388.85},0).wait(1).to({rotation:-6.0003,x:487.9,y:1414.6},0).wait(1).to({rotation:2.2497,x:474.7,y:1440.35},0).wait(1).to({rotation:10.4998,x:461.4,y:1466.1},0).wait(1).to({rotation:18.7498,x:448.15,y:1491.85},0).wait(1).to({rotation:26.9999,x:434.85,y:1517.6},0).wait(1).to({rotation:35.2499,x:421.6,y:1543.4},0).wait(1).to({rotation:43.5,x:408.35,y:1569.15},0).wait(1).to({rotation:51.75,x:395.05,y:1594.95},0).wait(1).to({rotation:60.0001,x:381.85,y:1620.7},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(108.8,-6.2,851.4000000000001,1939.7);


(lib.fleur_rose1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.Symbole8();
	this.instance.setTransform(276.1,138.1,1,1,0,0,0,276.1,138.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({rotation:5.5264,x:287.6,y:159.6},0).wait(1).to({rotation:11.0527,x:299.15,y:181.05},0).wait(1).to({rotation:16.5791,x:310.65,y:202.5},0).wait(1).to({rotation:22.1055,x:322.2,y:223.95},0).wait(1).to({rotation:27.6318,x:333.7,y:245.4},0).wait(1).to({rotation:33.1582,x:345.25,y:266.8},0).wait(1).to({rotation:38.6846,x:356.8,y:288.25},0).wait(1).to({rotation:44.2109,x:368.3,y:309.75},0).wait(1).to({rotation:49.7373,x:379.85,y:331.2},0).wait(1).to({rotation:55.2637,x:391.35,y:352.65},0).wait(1).to({rotation:60.7901,x:402.9,y:374.1},0).wait(1).to({rotation:66.3164,x:414.45,y:395.55},0).wait(1).to({rotation:71.8428,x:426,y:417},0).wait(1).to({rotation:77.3692,x:437.5,y:438.45},0).wait(1).to({rotation:82.8955,x:449.05,y:459.95},0).wait(1).to({rotation:88.4219,x:460.55,y:481.35},0).wait(1).to({rotation:93.9483,x:472.15,y:502.85},0).wait(1).to({rotation:99.4746,x:483.65,y:524.25},0).wait(1).to({rotation:105.001,x:495.15,y:545.7},0).wait(1).to({rotation:99.751,x:483.35,y:560.15},0).wait(1).to({rotation:94.5009,x:471.6,y:574.65},0).wait(1).to({rotation:89.2509,x:459.7,y:589.15},0).wait(1).to({rotation:84.0008,x:447.9,y:603.65},0).wait(1).to({rotation:78.7508,x:436.1,y:618.15},0).wait(1).to({rotation:73.5007,x:424.3,y:632.6},0).wait(1).to({rotation:68.2506,x:412.5,y:647.05},0).wait(1).to({rotation:63.0006,x:400.7,y:661.55},0).wait(1).to({rotation:57.7506,x:388.9,y:676.05},0).wait(1).to({rotation:52.5005,x:377.1,y:690.5},0).wait(1).to({rotation:47.2505,x:365.25,y:705},0).wait(1).to({rotation:42.0004,x:353.5,y:719.5},0).wait(1).to({rotation:36.7504,x:341.6,y:733.95},0).wait(1).to({rotation:31.5003,x:329.85,y:748.4},0).wait(1).to({rotation:26.2503,x:318,y:762.9},0).wait(1).to({rotation:21.0002,x:306.2,y:777.4},0).wait(1).to({rotation:15.7502,x:294.4,y:791.85},0).wait(1).to({rotation:10.5001,x:282.6,y:806.35},0).wait(1).to({rotation:5.2501,x:270.8,y:820.75},0).wait(1).to({rotation:0,x:259,y:835.3},0).wait(1).to({rotation:7.5001,x:270.95,y:849.1},0).wait(1).to({rotation:15.0001,x:283,y:862.95},0).wait(1).to({rotation:22.5002,x:295,y:876.85},0).wait(1).to({rotation:30.0002,x:306.95,y:890.65},0).wait(1).to({rotation:37.5003,x:319,y:904.55},0).wait(1).to({rotation:45.0003,x:331,y:918.4},0).wait(1).to({rotation:52.5004,x:343,y:932.2},0).wait(1).to({rotation:60.0004,x:354.95,y:946.05},0).wait(1).to({rotation:67.5005,x:366.95,y:959.9},0).wait(1).to({rotation:75.0005,x:378.95,y:973.75},0).wait(1).to({rotation:82.5006,x:391,y:987.55},0).wait(1).to({rotation:90.0006,x:402.95,y:1001.4},0).wait(1).to({rotation:97.5006,x:415,y:1015.25},0).wait(1).to({rotation:105.0007,x:427,y:1029.1},0).wait(1).to({rotation:112.5008,x:438.95,y:1042.95},0).wait(1).to({rotation:120.0008,x:451,y:1056.75},0).wait(1).to({rotation:127.5009,x:463,y:1070.65},0).wait(1).to({rotation:135.0009,x:474.95,y:1084.45},0).wait(1).to({rotation:142.501,x:487,y:1098.25},0).wait(1).to({rotation:150.001,x:499,y:1112.1},0).wait(1).to({rotation:144.0009,x:487.9,y:1135.95},0).wait(1).to({rotation:138.0009,x:476.7,y:1159.8},0).wait(1).to({rotation:132.0008,x:465.5,y:1183.7},0).wait(1).to({rotation:126.0008,x:454.4,y:1207.5},0).wait(1).to({rotation:120.0007,x:443.25,y:1231.35},0).wait(1).to({rotation:114.0007,x:432.1,y:1255.25},0).wait(1).to({rotation:108.0006,x:420.95,y:1279.05},0).wait(1).to({rotation:102.0006,x:409.75,y:1302.9},0).wait(1).to({rotation:96.0005,x:398.65,y:1326.75},0).wait(1).to({rotation:90.0005,x:387.5,y:1350.65},0).wait(1).to({rotation:84.0004,x:376.3,y:1374.5},0).wait(1).to({rotation:78.0003,x:365.15,y:1398.3},0).wait(1).to({rotation:72.0003,x:354,y:1422.15},0).wait(1).to({rotation:66.0002,x:342.9,y:1446},0).wait(1).to({rotation:60.0002,x:331.75,y:1469.85},0).wait(1).to({rotation:54.0001,x:320.6,y:1493.65},0).wait(1).to({rotation:48.0001,x:309.4,y:1517.55},0).wait(1).to({rotation:42,x:298.3,y:1541.45},0).wait(1).to({rotation:36,x:287.15,y:1565.25},0).wait(1).to({rotation:29.9999,x:276,y:1589.1},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-32,-8.6,839.2,1855.3);


(lib.fleur_jaune2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.Symbole9();
	this.instance.setTransform(313.1,134.2,1,1,0,0,0,313.1,134.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:313,rotation:-3.9473,x:306.85,y:152.2},0).wait(1).to({rotation:-7.8947,x:300.7,y:170.25},0).wait(1).to({rotation:-11.842,x:294.55,y:188.25},0).wait(1).to({rotation:-15.7894,x:288.35,y:206.3},0).wait(1).to({rotation:-19.7367,x:282.15,y:224.3},0).wait(1).to({rotation:-23.6841,x:276,y:242.3},0).wait(1).to({rotation:-27.6314,x:269.85,y:260.4},0).wait(1).to({rotation:-31.5787,x:263.7,y:278.4},0).wait(1).to({rotation:-35.5261,x:257.55,y:296.4},0).wait(1).to({rotation:-39.4734,x:251.3,y:314.45},0).wait(1).to({rotation:-43.4208,x:245.15,y:332.45},0).wait(1).to({rotation:-47.3681,x:239,y:350.5},0).wait(1).to({rotation:-51.3154,x:232.85,y:368.5},0).wait(1).to({rotation:-55.2628,x:226.65,y:386.55},0).wait(1).to({rotation:-59.2101,x:220.5,y:404.55},0).wait(1).to({rotation:-63.1575,x:214.35,y:422.65},0).wait(1).to({rotation:-67.1048,x:208.15,y:440.6},0).wait(1).to({rotation:-71.0522,x:202,y:458.65},0).wait(1).to({rotation:-74.9995,x:195.8,y:476.65},0).wait(1).to({rotation:-70.4995,x:205.25,y:491.8},0).wait(1).to({rotation:-65.9995,x:214.6,y:506.9},0).wait(1).to({rotation:-61.4995,x:224.05,y:522.05},0).wait(1).to({rotation:-56.9995,x:233.4,y:537.15},0).wait(1).to({rotation:-52.4995,x:242.85,y:552.3},0).wait(1).to({rotation:-47.9995,x:252.3,y:567.4},0).wait(1).to({rotation:-43.4995,x:261.7,y:582.5},0).wait(1).to({rotation:-38.9995,x:271.05,y:597.65},0).wait(1).to({rotation:-34.4995,x:280.45,y:612.7},0).wait(1).to({rotation:-29.9995,x:289.85,y:627.85},0).wait(1).to({rotation:-25.4995,x:299.25,y:643},0).wait(1).to({rotation:-20.9995,x:308.7,y:658.1},0).wait(1).to({rotation:-16.4995,x:318.1,y:673.15},0).wait(1).to({rotation:-11.9995,x:327.5,y:688.3},0).wait(1).to({rotation:-7.4995,x:336.85,y:703.45},0).wait(1).to({rotation:-2.9995,x:346.25,y:718.5},0).wait(1).to({rotation:1.5005,x:355.7,y:733.65},0).wait(1).to({rotation:6.0005,x:365.1,y:748.75},0).wait(1).to({rotation:10.5005,x:374.5,y:763.9},0).wait(1).to({rotation:15.0005,x:383.95,y:779},0).wait(1).to({rotation:7.1001,x:374.35,y:795.35},0).wait(1).to({rotation:-0.8002,x:364.75,y:811.75},0).wait(1).to({rotation:-8.7006,x:355.25,y:828.1},0).wait(1).to({rotation:-16.601,x:345.65,y:844.45},0).wait(1).to({rotation:-24.5014,x:336.15,y:860.8},0).wait(1).to({rotation:-32.4017,x:326.55,y:877.2},0).wait(1).to({rotation:-40.3021,x:317,y:893.55},0).wait(1).to({rotation:-48.2025,x:307.45,y:909.9},0).wait(1).to({rotation:-56.1029,x:297.85,y:926.25},0).wait(1).to({rotation:-64.0032,x:288.3,y:942.55},0).wait(1).to({rotation:-71.9036,x:278.7,y:959},0).wait(1).to({rotation:-79.804,x:269.2,y:975.3},0).wait(1).to({rotation:-87.7044,x:259.65,y:991.7},0).wait(1).to({rotation:-95.6047,x:250.1,y:1008},0).wait(1).to({rotation:-103.5051,x:240.5,y:1024.35},0).wait(1).to({rotation:-111.4055,x:230.95,y:1040.7},0).wait(1).to({rotation:-119.3059,x:221.35,y:1057.05},0).wait(1).to({rotation:-127.2062,x:211.85,y:1073.4},0).wait(1).to({rotation:-135.1066,x:202.25,y:1089.8},0).wait(1).to({rotation:-143.007,x:192.7,y:1106.1},0).wait(1).to({rotation:-136.257,x:202.95,y:1130.8},0).wait(1).to({rotation:-129.5069,x:213.1,y:1155.5},0).wait(1).to({rotation:-122.7569,x:223.25,y:1180.2},0).wait(1).to({rotation:-116.0069,x:233.4,y:1204.85},0).wait(1).to({rotation:-109.2569,x:243.6,y:1229.55},0).wait(1).to({rotation:-102.5068,x:253.75,y:1254.25},0).wait(1).to({rotation:-95.7568,x:263.95,y:1278.95},0).wait(1).to({rotation:-89.0068,x:274.2,y:1303.6},0).wait(1).to({rotation:-82.2567,x:284.3,y:1328.3},0).wait(1).to({rotation:-75.5067,x:294.5,y:1352.95},0).wait(1).to({rotation:-68.7567,x:304.65,y:1377.6},0).wait(1).to({rotation:-62.0067,x:314.85,y:1402.3},0).wait(1).to({rotation:-55.2566,x:325,y:1427},0).wait(1).to({rotation:-48.5066,x:335.15,y:1451.65},0).wait(1).to({rotation:-41.7566,x:345.35,y:1476.35},0).wait(1).to({rotation:-35.0066,x:355.55,y:1501},0).wait(1).to({rotation:-28.2565,x:365.75,y:1525.65},0).wait(1).to({rotation:-21.5065,x:375.9,y:1550.35},0).wait(1).to({rotation:-14.7565,x:386.1,y:1575.05},0).wait(1).to({rotation:-8.0064,x:396.3,y:1599.75},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-138.1,-8,863.1,1800.1);


(lib.fleur_jaune = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.Symbole7();
	this.instance.setTransform(177.5,142.1,1,1,0,0,0,177.5,142.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({rotation:6.3158,x:168.1,y:162.95},0).wait(1).to({rotation:12.6317,x:158.85,y:183.75},0).wait(1).to({rotation:18.9475,x:149.55,y:204.65},0).wait(1).to({rotation:25.2634,x:140.15,y:225.45},0).wait(1).to({rotation:31.5792,x:130.9,y:246.3},0).wait(1).to({rotation:37.8951,x:121.5,y:267.15},0).wait(1).to({rotation:44.2109,x:112.25,y:288},0).wait(1).to({rotation:50.5267,x:102.95,y:308.85},0).wait(1).to({rotation:56.8426,x:93.65,y:329.7},0).wait(1).to({rotation:63.1584,x:84.3,y:350.55},0).wait(1).to({rotation:69.4743,x:75,y:371.4},0).wait(1).to({rotation:75.7901,x:65.65,y:392.25},0).wait(1).to({rotation:82.1059,x:56.4,y:413.05},0).wait(1).to({rotation:88.4218,x:47.05,y:433.95},0).wait(1).to({rotation:94.7376,x:37.75,y:454.75},0).wait(1).to({rotation:101.0535,x:28.4,y:475.6},0).wait(1).to({rotation:107.3693,x:19.1,y:496.5},0).wait(1).to({rotation:113.6852,x:9.8,y:517.3},0).wait(1).to({rotation:120.001,x:0.5,y:538.15},0).wait(1).to({rotation:110.251,x:11.7,y:550.3},0).wait(1).to({rotation:100.501,x:22.9,y:562.4},0).wait(1).to({rotation:90.7511,x:34.05,y:574.55},0).wait(1).to({rotation:81.0011,x:45.3,y:586.6},0).wait(1).to({rotation:71.2511,x:56.5,y:598.75},0).wait(1).to({rotation:61.5011,x:67.7,y:610.9},0).wait(1).to({rotation:51.7511,x:78.95,y:623},0).wait(1).to({rotation:42.0012,x:90.15,y:635.1},0).wait(1).to({rotation:32.2512,x:101.35,y:647.2},0).wait(1).to({rotation:22.5012,x:112.6,y:659.4},0).wait(1).to({rotation:12.7512,x:123.85,y:671.45},0).wait(1).to({rotation:3.0012,x:135.05,y:683.6},0).wait(1).to({rotation:-6.7487,x:146.25,y:695.7},0).wait(1).to({rotation:-16.4987,x:157.5,y:707.85},0).wait(1).to({rotation:-26.2487,x:168.7,y:719.95},0).wait(1).to({rotation:-35.9987,x:179.9,y:732},0).wait(1).to({rotation:-45.7487,x:191.15,y:744.15},0).wait(1).to({rotation:-55.4986,x:202.35,y:756.25},0).wait(1).to({rotation:-65.2486,x:213.5,y:768.4},0).wait(1).to({rotation:-74.9986,x:224.7,y:780.5},0).wait(1).to({rotation:-67.4987,x:213.75,y:797.8},0).wait(1).to({rotation:-59.9988,x:202.7,y:815.15},0).wait(1).to({rotation:-52.4989,x:191.7,y:832.45},0).wait(1).to({rotation:-44.999,x:180.65,y:849.8},0).wait(1).to({rotation:-37.4991,x:169.6,y:867.1},0).wait(1).to({rotation:-29.9992,x:158.55,y:884.35},0).wait(1).to({rotation:-22.4993,x:147.55,y:901.75},0).wait(1).to({rotation:-14.9994,x:136.5,y:919},0).wait(1).to({rotation:-7.4995,x:125.5,y:936.35},0).wait(1).to({rotation:0.0005,x:114.45,y:953.6},0).wait(1).to({rotation:7.5004,x:103.4,y:970.95},0).wait(1).to({rotation:15.0003,x:92.35,y:988.25},0).wait(1).to({rotation:22.5002,x:81.3,y:1005.55},0).wait(1).to({rotation:30.0001,x:70.25,y:1022.85},0).wait(1).to({rotation:37.5,x:59.2,y:1040.15},0).wait(1).to({rotation:44.9999,x:48.15,y:1057.5},0).wait(1).to({rotation:52.4998,x:37.1,y:1074.75},0).wait(1).to({rotation:59.9997,x:26.1,y:1092.05},0).wait(1).to({rotation:67.4996,x:15,y:1109.4},0).wait(1).to({rotation:74.9995,x:4.05,y:1126.7},0).wait(1).to({rotation:63.7495,x:16.15,y:1151.7},0).wait(1).to({rotation:52.4996,x:28.25,y:1176.7},0).wait(1).to({rotation:41.2496,x:40.4,y:1201.75},0).wait(1).to({rotation:29.9996,x:52.55,y:1226.7},0).wait(1).to({rotation:18.7496,x:64.75,y:1251.7},0).wait(1).to({rotation:7.4997,x:76.85,y:1276.7},0).wait(1).to({rotation:-3.7503,x:88.95,y:1301.7},0).wait(1).to({rotation:-15.0003,x:101.1,y:1326.7},0).wait(1).to({rotation:-26.2503,x:113.2,y:1351.7},0).wait(1).to({rotation:-37.5002,x:125.3,y:1376.7},0).wait(1).to({rotation:-48.7502,x:137.5,y:1401.7},0).wait(1).to({rotation:-60.0002,x:149.55,y:1426.7},0).wait(1).to({rotation:-71.2502,x:161.7,y:1451.6},0).wait(1).to({rotation:-82.5001,x:173.75,y:1476.65},0).wait(1).to({rotation:-93.7501,x:185.9,y:1501.65},0).wait(1).to({rotation:-105.0001,x:198,y:1526.6},0).wait(1).to({rotation:-116.2501,x:210.15,y:1551.6},0).wait(1).to({rotation:-127.5,x:222.25,y:1576.6},0).wait(1).to({rotation:-138.75,x:234.35,y:1601.55},0).wait(1).to({rotation:-150,x:246.45,y:1626.6},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-211.2,0,682.4,1838.4);


(lib.fenetreai = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// plantes
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FEAF87").s().p("AgWDrIAAnVIAsAAIAAHVg");
	this.shape.setTransform(299.1,463.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DDEBB0").s().p("AAWgUQg8g/hJgSQAOgJAMADQBGAUA1BAQArAyAfBSQgvhVgrgsg");
	this.shape_1.setTransform(321,427.6779);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#A0C981").s().p("AASgXQhRhVg/gMQAVgLASgBQASgBAgAJQBAAQAyBcQApBKAJBLQgihOhLhOg");
	this.shape_2.setTransform(321.35,430.1447);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E9F2CB").s().p("Ag/g4QAugqA4gXQA7gYA7ABQAEAAAYAKQg0AAg0APQhKAWg4AvQhPBCg4CCQAjh8BWhOg");
	this.shape_3.setTransform(282.225,430.348);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#C5E6AE").s().p("Ah8gzQAng3A6gkQA9gmBGgHQAdgEApARQAqARgQAAQgWAAgzAKQgwAJgYAIQhbAhg2A/QgkAqgeBAQgTAngdBOQAMiSBEheg");
	this.shape_4.setTransform(282.4188,433.9619);

	this.instance = new lib.Group();
	this.instance.setTransform(308.55,438.8,1,1,0,0,0,27.5,20.6);
	this.instance.alpha = 0.2109;

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#C7714C").s().p("Ag5CzQgpgKgkgRQgggPgFgKIgCgDQgUgogMg0QgJgsgHhcIgFhTIG9AAIAFAmQAFAvgEAtQgNCPhZBEQgrAihBAAQghAAgngJg");
	this.shape_5.setTransform(299.0191,436.8643);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#B55D36").s().p("AAEDjQgcgBghgEQgdgDgNgEQhTgYgyhKQglg1gOhFQgKgugHhcIgEhTIJhAAIgEBTQgIBcgJAuQgQBJgmA2Qg3BNhcAUQgjAIgoAAIgEAAg");
	this.shape_6.setTransform(306.9,440.7265);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#F2986B").s().p("AgVDXIAAmtIAsAAIAAGtg");
	this.shape_7.setTransform(280.6,461.4);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#F2986B").s().p("AgWDXIAAmtIAsAAIAAGtg");
	this.shape_8.setTransform(333.1,461.4);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#DDEBB0").s().p("ACtB0QgRgbgpg5Qgug9gOgOQgpgpgwgNQgsgMhsAAIgNAAIAZgEQBygPBIAkQA2AbA4BFQAbAhAzBPQgMACgHAAQgGAAgCgCg");
	this.shape_9.setTransform(284.925,406.5272);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#A0C981").s().p("ABeAEQghgzghgbQgpglgygFIgJAAQgSgEgbgCQg2gFgvAFIACgCIBLgeQBRgbAoAJQA7APA4A4QAxAwAgA+QAfA9AMBFQgXAWgSAOQgfhZg1hSg");
	this.shape_10.setTransform(284.525,409.2264);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#B6DE97").s().p("ABIhBQALAEARgCQgYAGgnAZQguAdgZAQQgmAbgbAaQBLhPBgg0g");
	this.shape_11.setTransform(260.85,403);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#7AA856").s().p("AhNgDQAngsAlgcQAugFA2AFQAbACASAEQgdgBgiALQgYAIgkASQhrA1g5A7QArg6AXgYg");
	this.shape_12.setTransform(262.825,404.5);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#E9F2CB").s().p("AgkgGQAcicBBiMQhoEPAGEgQAAASgBAIQgDANgIAHQgMicAdiZg");
	this.shape_13.setTransform(311.7597,390.075);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#C5E6AE").s().p("AgsFMQgUgBgNAAQgJivAnipQApisBViUQg6DZgUByQgfC6AQCWIgegCg");
	this.shape_14.setTransform(312.1079,386.55);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#DDEBB0").s().p("ACLgUQg+gqhCgKQhCgKhCAZQhCAZg3A2IgEgTQA5g2BDgYQBEgYBCAMQBFAMA8AuQA+AtAsBMQgvhGg9gqg");
	this.shape_15.setTransform(333.825,420.3137);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#A0C981").s().p("ACwAfQg1gygvgZQhNgohTARQhVAQhCBFIgHgBQgJgBgFgFQgGgHgCgKQgCgKACgLQACgMAYgUQAcgZAlgRQBogxBsAjQBFAWA+BEQBBBEAfBYQg6hEggggg");
	this.shape_16.setTransform(335.6125,421.6915);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#DDEBB0").s().p("AjoDoQgThdAihgQAihcBIhCQCKh/DVAIQhyAKhJAbQiLAzhNB9QggAygMA6QgMA8AKA5QAEASgEAGQgDAGgIABIgDAAQgGAAgDgDg");
	this.shape_17.setTransform(335.0126,404.9623);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#A0C981").s().p("AkkDaQgGgLABgYQAChGALg0QANhBAdgwQA1hZBtgyQBZgoB4gIQBugIA8AjQg6gShTAKQhQAKhIAiQhJAjg2A4Qg4A5geBKQgfBNAEBOIgDAoQgrgDgMgUg");
	this.shape_18.setTransform(339.1433,404.6088);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#DDEBB0").s().p("ACRBlQgihXgthDQgyhLhBg2QhIg6hRgbQB9AfBkBoQBTBXA9CGQAXA0AIAkQAKAygLApQgYhfgchIg");
	this.shape_19.setTransform(286.3814,384.425);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#A0C981").s().p("ACVBhQgqhfgzhFQg7hRhMg2QhTg6hagPQBCgDBBATQBCATA3AmQBSA6BHBmQBkCQAACWQACABgnAXQgkhsgfhHg");
	this.shape_20.setTransform(282.5549,383.8545);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#B6DE97").s().p("ACNAmQghgsg/g6Qg4g1hEgbQhJgfhJAGQCKgcCPB1QByBcAtBoQAJAYABAHQADAUgLAJQgfhQgtg6g");
	this.shape_21.setTransform(284.4731,399.5874);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#7AA856").s().p("ACxAiQhAiKh0hYQg/gwhDgVQhLgYhEANQAUgbAkgLQAigLAmAEQBJAJBXAzQCJBQBCCOQAiBJAQBcQAPBXgEBXQgGgEgBAGIgnANQAKiSg/iLg");
	this.shape_22.setTransform(284.9421,411.2347);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#B6DE97").s().p("AgKgwQBtgdBvAfQgCAJgKADQgGABgLgDQhFgThbAQQh6AVhsBRQBbhSBsgdg");
	this.shape_23.setTransform(279.2,415.6058);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#7AA856").s().p("AiWgGQBDgzBAgXQBIgaBJANQBOAOA0A3QgFgDAQAPQgEAMgLAFQgLAGgMgBQgJgBgNgFIgVgJQg1gYg/AAQg5AAg8ATQg0APg8AgQgkAThHArQBAhCA0gng");
	this.shape_24.setTransform(279.675,416.4971);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#B6DE97").s().p("AjQBxQgIgBADgGQAZg9AugxQAugyA7gcQA7gcBDgCQBEgDA6AaQg5gSg9ADQg9ADg2AZQg3AZgrAsQgrArgYA3QgGAPgGAEQgEADgGAAIgDAAg");
	this.shape_25.setTransform(330.3452,409.774);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#7AA856").s().p("Aj8CjQgNgDgLADQADhAAZg8QAZg7AsguQAsgvA6gbQA8gcA/gDQA/gDA+AXQA9AXAtAtQgtgdg3gMQg3gMg4AIQg2AIgyAaQgyAagmApQgjAlgdA4QgVAqgXBAQgHgGgLgDg");
	this.shape_26.setTransform(332.85,413.8077);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#598538").s().p("AAbgKQgkgphAgbQAzAIAoAWQAVALALAKQAQATAFAhQAFAdgFAZQgHgyglgng");
	this.shape_27.setTransform(355.525,408.225);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#7AA856").s().p("AhEDhQgMgHgHgOQgKgVADgoQAHhpA0hjQAyhiBRhFQhDBlgjB2QglB1AAB3QgFACgFAAQgHAAgIgEg");
	this.shape_28.setTransform(317.4904,392.8663);

	this.instance_1 = new lib.Ellipse_7();
	this.instance_1.setTransform(75.25,424.6,1,1,0,0,0,0.8,2.6);
	this.instance_1.alpha = 0.25;

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#48702A").s().p("AgOA8QgKgzAIgxQAFgkASADQANADAAAjQABAigCAPQgCAdgJAUQgEALgHAAQgIAAgDgOg");
	this.shape_29.setTransform(76.0535,428.1847);

	this.instance_2 = new lib.Ellipse_6();
	this.instance_2.setTransform(113.25,430,1,1,0,0,0,1.7,2.1);
	this.instance_2.alpha = 0.25;

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#6E9C4B").s().p("AgjBIQgIgFAAgRQAChGA4gzIgDACIAGgDQAKgFAJAIQAHAHAAAJQAAAHgDAKQgLAkgLAVQgPAegTASQgHAGgGAAQgEAAgDgDg");
	this.shape_30.setTransform(113.4036,433.8568);

	this.instance_3 = new lib.Ellipse_5();
	this.instance_3.setTransform(124.8,444.1,1,1,0,0,0,1,2.5);
	this.instance_3.alpha = 0.25;

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#588735").s().p("AgWA+QgDgDgBgFQgLg0ATgqQALgYAQgCQAQAAAFASQABAFAAAUQAAAqgdAmQgHAKgIAAQgGAAgDgFg");
	this.shape_31.setTransform(126.2199,446.575);

	this.instance_4 = new lib.Ellipse_4();
	this.instance_4.setTransform(108.85,449.8,1,1,0,0,0,1.7,4.5);
	this.instance_4.alpha = 0.25;

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#7CB054").s().p("AAAAHQgHAAAAgGQgBgCACgDQADgCACABQAAAAAAgBQAAAAABAAQAAAAAAAAQABAAABAAQAEABABADQACACgDAEQgBADgEAAIgBAAg");
	this.shape_32.setTransform(111.5507,444.6111);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#588735").s().p("AAIBQQgKgBgOgJQgagRgPgZQgQgbAEgdQADgaASgMQAMgIAZgDQAlgHATARQAYAUACAkQABAVgJAWQgJAVgSAPQgPAMgMAAIgBAAg");
	this.shape_33.setTransform(112.3288,450.3591);

	this.instance_5 = new lib.Ellipse_3();
	this.instance_5.setTransform(107.05,416.05,1,1,0,0,0,5.4,3);
	this.instance_5.alpha = 0.25;

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#7CB054").s().p("AgEAGQgFgFADgEQACgDACAAQACgBACACQAAAAAAAAQAAgBABABQAAAAABAAQABABABABQADADgBACQgBAEgEABIgDABQgBAAgDgCg");
	this.shape_34.setTransform(103.2596,422.375);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#588735").s().p("Ag5BEQgXgJgJgOQgMgTAIgbQANgpAlgSQALgFARgEQAXgGAVACQAwADAPAeQAIAPgFAUQgEAQgMAQQgXAegnAMQgSAFgRAAQgUAAgTgGg");
	this.shape_35.setTransform(108.8669,419.1094);

	this.instance_6 = new lib.Ellipse_2();
	this.instance_6.setTransform(81.2,416.5,1,1,0,0,0,2.6,4.5);
	this.instance_6.alpha = 0.25;

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#7CB054").s().p("AgGADQgCgCACgCQABgDADgBQgCAAAAAAQgBAAABAAQAAAAABgBQACAAABgBQAEAAACACQAEADgCAEQgCAEgEABIgDABQgEAAgBgFg");
	this.shape_36.setTransform(87.1989,419.7);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#588735").s().p("AgnBRQgfgTgHgnQgFgYAHgZQAHgZARgTQAOgQAPgCQALgBARAIQAgAQAUAYQAWAdABAfQAAAdgRARQgMAKgcAIQgTAGgOAAQgSAAgMgIg");
	this.shape_37.setTransform(85.1458,413.8838);

	this.instance_7 = new lib.Ellipse_1();
	this.instance_7.setTransform(63,446.1,1,1,0,0,0,2.6,3);
	this.instance_7.alpha = 0.25;

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#7CB054").s().p("AgEAFQgFgFADgEQACgDADAAQACAAACACQAAAAAAgBQAAAAABAAQAAABABAAQABABAAABQACADAAADQgCAEgEABQgDAAgDgDg");
	this.shape_38.setTransform(68.4079,445.375);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#7CB054").s().p("AgEAFQgFgFADgEQACgDADAAQACAAACACQAAAAAAgBQAAAAABAAQAAABABAAQABABAAABQACADAAADQgCAEgEABQgDAAgDgDg");
	this.shape_39.setTransform(68.4079,445.375);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#588735").s().p("AgKBaQgPgCgNgIQgYgPgIgfQgHgbAJgdQAIgYASgSQASgSAXgGQACgBAKAAQAMgBAKADQAZAIAKAXQAKAWgIAmQgGAggKARQgOAZgXAJQgKADgKAAIgHAAg");
	this.shape_40.setTransform(65.0543,450.8887);

	this.instance_8 = new lib.Ellipse_0();
	this.instance_8.setTransform(58.3,428.2,1,1,0,0,0,2.9,4.4);
	this.instance_8.alpha = 0.3281;

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#92BF6F").s().p("AAAAHQgHgBAAgGQAAgDACgBQACgCADABQAAgBAAAAQAAAAAAAAQAAAAABAAQABAAABAAQAEACABADQABADgDADQgCACgDAAIgBAAg");
	this.shape_41.setTransform(63.2375,425.2571);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#6E9C4B").s().p("AgsBIQgXgOgJgYQgKgYAGgZQAFgaASgSQAPgQATgFQAVgGAQAKQAiAHARASQALALAFARQAEAQgDAPQgGAfgcAXQgVASgYADIgHAAQgVAAgTgLg");
	this.shape_42.setTransform(62.8135,430.689);

	this.instance_9 = new lib.Ellipse();
	this.instance_9.setTransform(88,446.1,1,1,0,0,0,2,4.9);
	this.instance_9.alpha = 0.3281;

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#92BF6F").s().p("AgGADQgCgCACgCQABgDADgBIACgBQAEgBACACQADADgBADQgCAEgEACIgCAAQgFAAgBgEg");
	this.shape_43.setTransform(92.9375,441.2624);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#6E9C4B").s().p("AgTBaQgXgEgRgOQgQgOgJgWQgIgUAAgWQACglAZgWQANgLARgDQASgEAOAIQAYgMAGgBQATgFARAHQAMAGAIANQAIAMABAPQADAXgNAgQgWA3glAQQgNAFgOAAIgPgBg");
	this.shape_44.setTransform(93.1687,446.139);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#D9D9D9").s().p("AhMCMQgkgFglgKIgdgJIAAkCIFfAAIAEAfQADAngCAjQgIBwg+AmQgzAehLAAQgcAAgegDg");
	this.shape_45.setTransform(86.8318,463.5474);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#BFBFBF").s().p("AjxCyIAAljIHjAAIAAFjg");
	this.shape_46.setTransform(93.175,467.025);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#48702A").s().p("AgzA+QgVgHgJgOQgKgRAHgZQAMgkAhgRQALgFAPgDQAUgFAUABQArADAOAbQAGAOgEASQgDAPgLAOQgWAbgjALQgPAFgQAAQgSAAgRgGg");
	this.shape_47.setTransform(87.5199,439.8422);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#6E9C4B").s().p("AgTiZIAIgBQAnCugKCGIgQABQANiagiiag");
	this.shape_48.setTransform(88.8581,435.225);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#6E9C4B").s().p("AiaAtQAkgsBwgfQBjgdA+ADIgBAIQg7gDhhAfQhsAigjArg");
	this.shape_49.setTransform(110.8,447.4609);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#6E9C4B").s().p("AgjgLQAhhXA8hAIAGAFQg7A/gdBVQgdBRAEBZIgOACQgEhZAghVg");
	this.shape_50.setTransform(106.2078,446.425);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#6E9C4B").s().p("AALACQgSg6gphUIAIgEQAuBiAQAtQAdBQgDA+IgPAEQADg/gZhQg");
	this.shape_51.setTransform(81.2601,437.5);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#6E9C4B").s().p("AATgJQgSgcgbggQgPgRglglIAGgGQBEBGAYAgQBCBXgIBBIgPAFQADhEgvhHg");
	this.shape_52.setTransform(76.5885,442.7);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#6E9C4B").s().p("AAAgJQgtgQgwgBIAAgIQByABBJA3IgKANQglgdgvgPg");
	this.shape_53.setTransform(78.85,448.175);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#6E9C4B").s().p("AgxCIIBbkUIAHACIhREXg");
	this.shape_54.setTransform(98.4,437.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.instance_9},{t:this.shape_42},{t:this.shape_41},{t:this.instance_8},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.instance_7},{t:this.shape_37},{t:this.shape_36},{t:this.instance_6},{t:this.shape_35},{t:this.shape_34},{t:this.instance_5},{t:this.shape_33},{t:this.shape_32},{t:this.instance_4},{t:this.shape_31},{t:this.instance_3},{t:this.shape_30},{t:this.instance_2},{t:this.shape_29},{t:this.instance_1},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.instance},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[]},1).wait(9));

	// Calque_3
	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f().s("#E8B8A0").ss(10).p("EAYkAgTMgxHAAAMAAAhAlMAxHAAAg");
	this.shape_55.setTransform(198.525,246.8);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f().s("#F9D6C2").ss(10).p("EAaIAh3Mg0PAAAMAAAhDtMA0PAAAg");
	this.shape_56.setTransform(198.575,246.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_56},{t:this.shape_55}]}).to({state:[]},1).wait(9));

	// bordure_bas
	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#513826").s().p("A67jJMA1yAAAIEOGSMg+JAABg");
	this.shape_57.setTransform(198.875,488.625);

	this.timeline.addTween(cjs.Tween.get(this.shape_57).to({_off:true},1).wait(9));

	// bordures_fenetre
	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#997552").s().p("EgCJAhhMAAGhFUIEFj8MAAIBPfg");
	this.shape_58.setTransform(383.9,254.375);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#997552").s().p("EgCEgnvIEGD8MAAEBFUIkLGPg");
	this.shape_59.setTransform(13.4,254.375);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#513826").s().p("AvhB7IAAj6IfDAAIkJD/g");
	this.shape_60.setTransform(297.525,12.825);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#513826").s().p("Avgh/IfBAAIAAD6I65AFg");
	this.shape_61.setTransform(99.4,12.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58}]}).to({state:[]},1).wait(9));

	// traits
	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#937B73").s().p("Ag/fhMAAAg/BIB/AAMAAAA/Bg");
	this.shape_62.setTransform(197.475,246.875);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#B29C93").s().p("A3zBAIAAh/MAvnAAAIAAB/g");
	this.shape_63.setTransform(198.55,313.8);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#B29C93").s().p("A3xBAIAAh/MAvjAAAIAAB/g");
	this.shape_64.setTransform(198.525,180.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_64},{t:this.shape_63},{t:this.shape_62}]}).to({state:[]},1).wait(9));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,397.8,508.8);


(lib.fenetre = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.fenetreai("synched",0);
	this.instance.setTransform(335.05,428.4,1.6852,1.6852,0,0,0,198.8,254.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.fenetre, new cjs.Rectangle(0,0,670.3,857.5), null);


(lib.etheritesvg = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// etherite_svg
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#322C23").ss(2.6,1,1).p("AA1p1QhugKApDcQAwFLiAFSQhlC/ApC9QCphaBQjcQB4lShGlfQgejmg8geg");
	this.shape.setTransform(438.7078,769.3283);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#A5975E").s().p("AhgD6QCAlSgwlLQgpjcBuAKQA8AeAeDmQBGFfh4FSQhQDcipBaQgpi9Bli/g");
	this.shape_1.setTransform(438.7078,769.3283);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#322C23").ss(2.6,1,1).p("Ag6pxQBtgogKC0QhFGGCpFTQBQEFgeCBQjRg8hQjSQhulVAKlSQAUkEB4gyg");
	this.shape_2.setTransform(153.8635,768.9864);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#A5975E").s().p("AhiFsQhulVAKlSQAUkEB4gyQBtgogKC0QhFGGCpFTQBQEFgeCBQjRg8hQjSg");
	this.shape_3.setTransform(153.8635,768.9864);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#322C23").ss(2.6,1,1).p("ACJrFQgygxgoBFQhFBkA7DcQBQH0lnFxIiWDmQF9hkDGigQDwkNgol8QgojciWjcg");
	this.shape_4.setTransform(399.2857,791.3205);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#A5975E").s().p("AjyH0QFnlxhQn0Qg7jcBFhkQAohFAyAxIA8BaQCWDcAoDcQAoF8jwENQjGCgl9Bkg");
	this.shape_5.setTransform(399.2857,791.3205);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#322C23").ss(2.6,1,1).p("AhsrEQAygeAyAyQAxBQgUDSQgxIbE1FyIBkDSQkjhbjaifQkYkOAelxQA8jcCMj6QAfgyAngUg");
	this.shape_6.setTransform(191.8548,791.2875);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#A5975E").s().p("AiAHXQkYkOAelxQA8jcCMj6QAfgyAngUQAygeAyAyQAxBQgUDSQgxIbE1FyIBkDSQkjhbjaifg");
	this.shape_7.setTransform(191.8548,791.2875);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#322C23").ss(2.6,1,1).p("AA6vNQhjgyAKCqQgoGtBZFfQA8ErjREEQi+DlAeDdICCAyQF7lAA8muQA8msiMnDQhQi9AAhlQgKhGgyAeg");
	this.shape_8.setTransform(385.1955,766.7906);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#A5975E").s().p("AkjOoQgejdC+jlQDRkEg8krQhZlfAomtQgKiqBjAyQAygeAKBGQAABlBQC9QCMHDg8GsQg8Gul7FAg");
	this.shape_9.setTransform(385.1955,766.7906);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#322C23").ss(2.6,1,1).p("AhzvGQBQhGAeB4QAdC0hZEiQgeHBDlFoQDmEihkEEIigBQQk/lehGmkQgonLCgmaQBQirgeiVg");
	this.shape_10.setTransform(213.5966,766.0605);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#A5975E").s().p("AkdDfQgonLCgmaQBQirgeiVQBQhGAeB4QAdC0hZEiQgeHBDlFoQDmEihkEEIigBQQk/lehGmkg");
	this.shape_11.setTransform(213.5966,766.0605);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#322C23").ss(2.6,1,1).p("Ag5s3QA6geBRAoIAUZxIi9AAQgVj8ALkCg");
	this.shape_12.setTransform(300.8222,750.7071);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#A5975E").s().p("AhXNEQgVj8ALkCIAox9QA6geBRAoIAUZxg");
	this.shape_13.setTransform(300.8222,750.7071);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("#665032").ss(2,1,1).p("AuNAvQNbCMOEh4AvJhwQOrCCPoiM");
	this.shape_14.setTransform(303,810.6192);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f().s("#876E40").ss(1.6,1,1).p("AwZk/QQlAyQOhGIhGHVQkiDSqoAAQp/AAkYi0g");
	this.shape_15.setTransform(300,805.35);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#F5E8B0").s().p("AuNCgIiMnfQQlAzQOhHIhGHVQkiDSqoAAQp/AAkYi0g");
	this.shape_16.setTransform(300,805.35);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f().s("#322C23").ss(2.6,1,1).p("AkmlEIG3g8QB4EsAeGZIjcA8Qg8m3k1kOg");
	this.shape_17.setTransform(375.5,737.85);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#A5975E").s().p("AkmlEIG3g8QB4EsAeGZIjcA8Qg8m3k1kOg");
	this.shape_18.setTransform(375.5,737.85);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f().s("#322C23").ss(2.6,1,1).p("AlTlJIF7gKQDHEYBlGPIqdAAg");
	this.shape_19.setTransform(343,740.35);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#A5975E").s().p("AlJFUIgKqdIF7gKQDHEYBlGPg");
	this.shape_20.setTransform(343,740.35);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f().s("#322C23").ss(2.6,1,1).p("AgslEIFxAKIAKJ/IqdgKQBtmOC1jxg");
	this.shape_21.setTransform(253.5,741.85);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#A5975E").s().p("AlOE7QBumOC0jxIFxAKIAKJ/g");
	this.shape_22.setTransform(253.5,741.85);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f().s("#322C23").ss(2.6,1,1).p("AiVliIGjAoQkhDvg8GQIi+AeQgKl7CClKg");
	this.shape_23.setTransform(221.9609,739.85);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#A5975E").s().p("AiVliIGjAoQkhDvg8GQIi+AeQgKl7CClKg");
	this.shape_24.setTransform(221.9609,739.85);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f().s("#F9E1A4").ss(2,1,1).p("AtvgEQNtBFNyhZ");
	this.shape_25.setTransform(299,695.8936);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f().s("#322C23").ss(2.6,1,1).p("AvshmQPTBuQGhuIgKCpQvVBRv6hlg");
	this.shape_26.setTransform(299.5,698.6401);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#A5975E").s().p("AvsAvIAAiVQPUBuQFhuIgKCpQm1Akm7AAQopAAo2g4g");
	this.shape_27.setTransform(299.5,698.6401);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f().s("#322C23").ss(2.6,1,1).p("AvWrPQH+g8HMA8QItgeHEAoQATD0A9F4QAAHBkEF8I5TAKQk2kOAooHg");
	this.shape_28.setTransform(299.2663,758.35);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#A5975E").s().p("AwwgnIBaqoQH+g8HMA8QItgeHEAoQATD0A9F4QAAHBkEF8I5TAKQk2kOAooHg");
	this.shape_29.setTransform(299.2663,758.35);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f().s("#312D24").ss(1.8,1,1).p("Ag5C7QCLksAymPQgUjmBaAUQCCgegeDIQgKGljwFwIBQGGIjlBkIjSlog");
	this.shape_30.setTransform(425.7813,780.6543);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#796A48").s().p("AkzFvID6i0QCLksAymPQgUjmBaAUQCCgegeDIQgKGljwFwIBQGGIjlBkg");
	this.shape_31.setTransform(425.7813,780.6543);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f().s("#312D24").ss(1.8,1,1).p("ABHCwQhukihPmtQAAiphagVQhlgxgTCVQgUEYDwIRIhaGGIEXC0ID6lAg");
	this.shape_32.setTransform(168.9231,781.7344);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#796A48").s().p("AjGI2IBamGQjwoRAUkYQATiVBlAxQBaAVAACpQBPGtBuEiIEED6Ij6FAg");
	this.shape_33.setTransform(168.9231,781.7344);

	this.instance = new lib.Path_17();
	this.instance.setTransform(293,871.9,1,1,0,0,0,156,10.1);
	this.instance.alpha = 0.6016;

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f().s("#322C23").ss(2.6,1,1).p("A6FjMQE2DvUoAeQSwgKH9kXIgoCgQoRD5xDAoQywgol7i9g");
	this.shape_34.setTransform(296,888.85);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#A5975E").s().p("A4hgEIhkjIQE2DvUoAeQSwgJH9kYIgoCgQoRD5xDAoQywgol7i9g");
	this.shape_35.setTransform(296,888.85);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f().s("#322C23").ss(2.6,1,1).p("A5xAGQBriYDxhcQD3hfFPgKIYrAKQJsBaCqDSQg8Dlo6A8QvUC+yvjcQkCgzhogqQiFg1AFhKg");
	this.shape_36.setTransform(293.9909,862.7649);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#A5975E").s().p("AyHDiQkCgzhogqQiFg1AFhKQBriYDxhcQD3hfFPgKIYrAKQJsBaCqDSQg8Dlo6A8QnGBYn2AAQpDAAqEh2g");
	this.shape_37.setTransform(293.9909,862.7649);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f().s("#292821").ss(2.6,1,1).p("AwyolQgeE1lACXQjmBtgUCCQgKDIIcBkQScDSRVjmQHghkAyi+QgKh4jShjQjmiChGksg");
	this.shape_38.setTransform(295.49,852.3614);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.lf(["#463B27","#918052","#5C4D33","#302E26"],[0,0.431,0.749,1],-188.6,-35.4,139.9,30.3).s().p("Ax4HCQochkAKjIQAUiCDmhtQFAiXAek1MAi1AAoQBGEsDmCCQDSBjAKB4QgyC+ngBkQpEB4pWAAQojAAo0hkg");
	this.shape_39.setTransform(295.49,852.3614);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f().s("#332C23").ss(1.6,1,1).p("AhZlOIDliMIiYMuIh/CHg");
	this.shape_40.setTransform(379,942.35);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#F5E8B0").s().p("AhZlOIDliMIiYMuIh/CHg");
	this.shape_41.setTransform(379,942.35);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f().s("#352F27").ss(1.5,1,1).p("AirlsQDMgoCLhkQhxHAgtIgIipARg");
	this.shape_42.setTransform(349.5,950.975);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#78633E").s().p("AirlsQDMgoCLhkQhwHAguIgIioARg");
	this.shape_43.setTransform(349.5,950.975);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f().s("#332C23").ss(1.6,1,1).p("Ai9mPQDGB4C1AUIgUJ1IjNgJIh8Ang");
	this.shape_44.setTransform(288.05,953.55);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#F5E8B0").s().p("Ai9mPQDGB3C1AVIgUJ1IjNgJIh8Ang");
	this.shape_45.setTransform(288.05,953.55);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f().s("#332C23").ss(1.5,1,1).p("AjlnzQCsDmAXIRIBkDcICkAUIgfspg");
	this.shape_46.setTransform(228.45,953.35);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#746041").s().p("ABCHgIhkjcQgYoRirjmIGsC+IAfMpg");
	this.shape_47.setTransform(228.45,953.35);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f().s("#312D24").ss(1.8,1,1).p("AzIphMAmRAAUQg7GWhRERIigDSIh4AoIjcDmIjmAUIkihuIjHgKIlACMIjSgUIjIjSIiCgeIAAigQgplxi9mug");
	this.shape_48.setTransform(297.5,942.35);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#796A48").s().p("AqYJOIjIjSIiCgeIAAigQgplxi9muMAmRAAUQg8GWhQERIigDSIh4AoIjcDmIjmAUIkihuIjHgKIlACMg");
	this.shape_49.setTransform(297.5,942.35);

	this.instance_1 = new lib.CompoundPath_0();
	this.instance_1.setTransform(296.5,85.4,1,1,0,0,0,54.4,84.9);
	this.instance_1.alpha = 0.8008;

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#ACDFEA").s().p("AheA8ICLizIAyDvg");
	this.shape_50.setTransform(313.5,145.35);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#6DB8D3").s().p("Ahyh8IDlAeIhQDbg");
	this.shape_51.setTransform(262.5,143.85);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#DCFAFF").s().p("AhPCgIAKlTICVFng");
	this.shape_52.setTransform(315,95.35);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#DEF8F6").s().p("AhUDDICpn9IhGJ1g");
	this.shape_53.setTransform(277.5,89.85);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#74BBD6").s().p("AkIBQIEhlJIDwCMIjwFng");
	this.shape_54.setTransform(323.5,143.35);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#C8F5F6").s().p("AjviQIHfgUIkhFJg");
	this.shape_55.setTransform(302,134.85);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#B9EFF3").s().p("AkNh3IFdh4IC+ErIk1C0g");
	this.shape_56.setTransform(270,144.35);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#9BDAE7").s().p("AAeIDIjHnCIhkrPIIbUdg");
	this.shape_57.setTransform(323,66.85);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#549BC4").s().p("AhApSIBjLPIDIHCInVAUg");
	this.shape_58.setTransform(302.5,60.85);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#7AC5DD").s().p("AEJqOIiqSlIlnB4g");
	this.shape_59.setTransform(269.5,66.85);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f().s("#285C7D").ss(2.7,1,1).p("AgEtHIIbUdIjwFoIphAKIjclyg");
	this.shape_60.setTransform(296.5,85.35);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.lf(["#B2EFF7","#5193BA","#D7FAFF","#3A7DA5"],[0,0.369,0.698,1],-60.9,-40.2,45,65.7).s().p("AoWHWIIS0dIIbUdIjwFoIphAKg");
	this.shape_61.setTransform(296.5,85.35);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f().s("#322C23").ss(2.6,1,1).p("AkmiEQFJhFEsBFICqEhQnpgnoIAxg");
	this.shape_62.setTransform(298,229.1125);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#A5975E").s().p("AkmiEQFJhFEsBFICqEhQnpgnoIAxg");
	this.shape_63.setTransform(298,229.1125);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f().s("#322C23").ss(2.6,1,1).p("AkwglQFIhaEZBaIAeB4QlBhalcBag");
	this.shape_64.setTransform(297.5,204.1);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#A5975E").s().p("AlOBSIAeh3QFJhaEYBaIAeB3QlBhYlcBYg");
	this.shape_65.setTransform(297.5,204.1);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f().s("#322C23").ss(2.6,1,1).p("AlsgNQF6h4FfBuIAABjQlKhslxBsg");
	this.shape_66.setTransform(297.5,188.7196);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#A5975E").s().p("AlOBMIgehZQF6h4FfBuIAABjQlKhslxBsg");
	this.shape_67.setTransform(297.5,188.7196);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f().s("#29261E").ss(2,1,1).p("AmegOQGZh4GkB4IAABFQmZh2mGCKg");
	this.shape_68.setTransform(299.5,178.85);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#756A57").s().p("AmegOQGah4GjB4IAABFQmZh3mGCLg");
	this.shape_69.setTransform(299.5,178.85);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f().s("#322C23").ss(2.6,1,1).p("Ak6CHIhaifQAehkDcgUIFJgKQC9AUApCCIhkCfg");
	this.shape_70.setTransform(300.5,178.85);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#A5975E").s().p("Ak6CHIhaifQAehkDcgUIFJgKQC9AUApCCIhkCfg");
	this.shape_71.setTransform(300.5,178.85);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f().s("#322C23").ss(2.6,1,1).p("AgEDIIi0nBIBQAUIEhHfg");
	this.shape_72.setTransform(345.5,221.35);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#A5975E").s().p("AgEDIIi0nBIBQAUIEhHfg");
	this.shape_73.setTransform(345.5,221.35);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f().s("#403428").ss(1.3,1,1).p("AiGD/IC9npIBQgUIAAHpg");
	this.shape_74.setTransform(263.5,219.85);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#8B7849").s().p("AA3jqIBQgUIAAHpIkNAUg");
	this.shape_75.setTransform(263.5,219.85);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f().s("#322C23").ss(2.6,1,1).p("ArjEnQDmkiBukDIB4goIKdAAQDJDeCVFbg");
	this.shape_76.setTransform(295,219.85);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#A5975E").s().p("AmPj+IB4goIKdAAQDJDeCVFbI3HAUQDmkiBukDg");
	this.shape_77.setTransform(295,219.85);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f().s("#564631").ss(2,1,1).p("AyjAvQSGjJTBDP");
	this.shape_78.setTransform(299.65,271.8803);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f().s("#FAE8A6").ss(2.3,1,1).p("AzIBiQO+lxXTFJ");
	this.shape_79.setTransform(300.5,262.5714);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f().s("#322C23").ss(2.6,1,1).p("AzWACQAAhYEYhHQGFh3InAJQJrgTFyCBQEDBRALBiQAACXleAxQtcBlu1hvQlUg8AUiWg");
	this.shape_80.setTransform(299.9444,265.1158);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#A5975E").s().p("AuWDUQlUg8AUiWQAAhYEYhHQGFh3InAJQJrgTFyCBQEDBRALBiQAACXleAxQmaAwmuAAQnYAAnxg6g");
	this.shape_81.setTransform(299.9444,265.1158);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f().s("#312D24").ss(1.8,1,1).p("AHboCQiNChiLD5Qi/FdmEEOIhaAeQA8lfDckCQE7lQCQiQg");
	this.shape_82.setTransform(494.5,482.85);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#796A48").s().p("AjChAQE6lQCRiQIDSAeQiOCiiKD4Qi+FdmFEOIhaAeQA8leDckDg");
	this.shape_83.setTransform(494.5,482.85);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f().s("#332D24").ss(1.8,1,1).p("AnfobQDwCzCqFVQDjFRDKDUIB4AKQhvkjgTi9Qh3jPiDiEQiVjIiWgeg");
	this.shape_84.setTransform(123,480.35);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#7F6C48").s().p("AFoISQjKjUjjlRQirlUjvi0IEYAeQCWAeCVDIQCDCEB3DPQAUC+BuEig");
	this.shape_85.setTransform(123,480.35);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f().s("#342F24").ss(2,1,1).p("AhyiGIDbAyIAKDbIjlgeg");
	this.shape_86.setTransform(531.5,419.85);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#5B4024").s().p("AhyBpIAAjvIDbAyIAKDbg");
	this.shape_87.setTransform(531.5,419.85);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f().s("#342F24").ss(2,1,1).p("Ahth8IDvAeIAADbIkDgUg");
	this.shape_88.setTransform(89,416.85);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#5B4024").s().p("AiBBpIAUjlIDvAeIAADbg");
	this.shape_89.setTransform(89,416.85);

	this.instance_2 = new lib.Path_4();
	this.instance_2.setTransform(417.5,361.6,1,1,0,0,0,105,100.5);
	this.instance_2.alpha = 0.7617;

	this.instance_3 = new lib.Path_5();
	this.instance_3.setTransform(188.55,363.65,1,1,0,0,0,101.2,102.7);
	this.instance_3.alpha = 0.75;

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f().s("#322C23").ss(2.6,1,1).p("Asz2LQMgDSH9QaQCLEDD7AoIA8gUIDwDcQmvJumtG2IhaAUQCfnggnlUQgUkEjck2QnMprs9qoQAKhQBaAKg");
	this.shape_90.setTransform(423,394.35);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#A5975E").s().p("AFeJYQgUkEjck2QnMprs9qoQAKhQBaAKIEEhQQMgDSH9QaQCMEDD6AoIA8gUIDwDcQmwJumsG2IhaAUQCfnggnlUg");
	this.shape_91.setTransform(423,394.35);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f().s("#322C23").ss(2.6,1,1).p("ALL2GQruC+obQaQiWEXjwBQIhQgKIgeDIQGFJNHDHDIB4AAQi0l8AymuQgLi+EElKQHgqdJOqeQgKg8gygUQhlgKjHhGg");
	this.shape_92.setTransform(182.5,393.85);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#A5975E").s().p("AjqWHQnDnDmFpNIAejIIBQAKQDwhQCWkXQIcwaLti+QDGBGBmAKQAxAUALA8QpOKengKdQkDFKAKC+QgyGuC0F8g");
	this.shape_93.setTransform(182.5,393.85);

	this.instance_4 = new lib.CompoundPath();
	this.instance_4.setTransform(239.5,509.3,1,1,0,0,0,61.8,97.2);
	this.instance_4.alpha = 0.6992;

	this.instance_5 = new lib.CompoundPath_1();
	this.instance_5.setTransform(305,498.35,1,1,0,0,0,47,89);
	this.instance_5.alpha = 0.6484;

	this.instance_6 = new lib.CompoundPath_2();
	this.instance_6.setTransform(296.05,553.35,1,1,0,0,0,124.2,144.1);
	this.instance_6.alpha = 0.75;

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#0E6591").s().p("AgJiBIBtDRIjHAyg");
	this.shape_94.setTransform(335,580.35);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#38B6DB").s().p("AifizICzBuICMD5g");
	this.shape_95.setTransform(315,578.35);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#9FEBF2").s().p("AhKhUIDRBtIkNA8g");
	this.shape_96.setTransform(291.5,591.85);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#18779E").s().p("AiLheIEXBQIipBtg");
	this.shape_97.setTransform(231,635.85);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#92EBEE").s().p("AheheIC9BjIhaBag");
	this.shape_98.setTransform(245.5,590.85);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#6FE2EB").s().p("AiViaIC9BQIBuDlg");
	this.shape_99.setTransform(364,571.85);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#B5F6F6").s().p("AhAAtIA8ifIBFDlg");
	this.shape_100.setTransform(284.5,525.85);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#A2EDEE").s().p("AiGh8IENB4IjbCBg");
	this.shape_101.setTransform(336.5,533.85);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#2D85B1").s().p("AhtCWIAeldIC9GPg");
	this.shape_102.setTransform(325,488.35);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#6EC7E0").s().p("Ag2giIBtigIgoGFg");
	this.shape_103.setTransform(292.5,474.85);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#49D7E5").s().p("AikAAICCizIDHFng");
	this.shape_104.setTransform(300.5,654.35);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#167B9F").s().p("AiaikIE1B4IiMDRg");
	this.shape_105.setTransform(265.5,677.85);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#83E0EC").s().p("AjCjWIGFDlIjHDIg");
	this.shape_106.setTransform(332.5,669.85);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#8ADDEB").s().p("AjHiQIGPhkIjRHpg");
	this.shape_107.setTransform(378,627.85);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#006F99").s().p("AjqipIFJgoICMGjg");
	this.shape_108.setTransform(335.5,642.35);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#B0F2ED").s().p("AifkDIFnCMImPF7g");
	this.shape_109.setTransform(289,639.35);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#A0EDF2").s().p("AgxkSIDbAyIlTHzg");
	this.shape_110.setTransform(243,643.85);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#00799D").s().p("AiajWID5AyIA8F7g");
	this.shape_111.setTransform(215.5,632.85);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#9CE7E9").s().p("AiuAtIENi9IBQEhg");
	this.shape_112.setTransform(202.5,588.85);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#19577C").s().p("AifAeIE/jHIhuFTg");
	this.shape_113.setTransform(240,578.35);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#82DEEE").s().p("AhjhAIDHiMIgyGZg");
	this.shape_114.setTransform(259,565.85);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#B5F5F5").s().p("AkrgdIA8i0IIbGjg");
	this.shape_115.setTransform(328,553.35);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#2492B6").s().p("AlxliILjiMIksJhIgUF8g");
	this.shape_116.setTransform(382,646.85);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#36B9DC").s().p("AtRG4IImtvILZAeIGkNRg");
	this.shape_117.setTransform(302,652.35);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#51C6DD").s().p("AnunuIPdBuIolNvg");
	this.shape_118.setTransform(222.5,646.85);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#1984AE").s().p("ApXlTIIIAKIKnIRIrjCMg");
	this.shape_119.setTransform(359,577.35);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#257BA9").s().p("Ap1DXIKJmPIJiiMIkYKJg");
	this.shape_120.setTransform(236,575.85);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#2B6F99").s().p("AD6mUIjmLZIkNBQg");
	this.shape_121.setTransform(267,511.85);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#E0FAFF").s().p("AgEnkIBtH9IjRHMg");
	this.shape_122.setTransform(302.5,459.85);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#A6F0F3").s().p("AD1q2IhaRzImPD6g");
	this.shape_123.setTransform(277.5,479.85);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#71D1E7").s().p("ApIGVIAA07IFKRLINHMCg");
	this.shape_124.setTransform(360.5,503.85);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#3D91B9").s().p("AKFumIAASlI0JKog");
	this.shape_125.setTransform(237.5,503.85);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f().s("#285B78").ss(2.8,1,1).p("AA82VISSdNIk2IcIhQHCI5dAAIhum4IlKomg");
	this.shape_126.setTransform(296,553.35);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.lf(["#80DCF3","#165680","#41B7DC","#13ACCC","#70DEF0"],[0,0.369,0.58,0.812,1],-140.2,-100.7,103.3,142.8).s().p("AsVWWIhum4IlKomIUJ9NISSdNIk2IcIhQHCg");
	this.shape_127.setTransform(296,553.35);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f().s("#FFF2BB").ss(1.8,1,1).p("AzwgFQTrgxT2BO");
	this.shape_128.setTransform(297.5,379.9003);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f().s("#322C23").ss(2.6,1,1).p("A3LhsQUnDlY2jvIA6CpQq5BDr6ABQsRABq/hFIgUifg");
	this.shape_129.setTransform(305.375,428.2266);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#A5975E").s().p("A23AzIgUifIAAAAQUnDlY2jvIA6CpQq5BDr6ABIggAAQsAAAqwhEg");
	this.shape_130.setTransform(305.375,428.2266);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f().s("#876E40").ss(1.6,1,1).p("A1jinQWLhFVGBFIBQD5Q2+Dw29jwg");
	this.shape_131.setTransform(297,404.1125);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#F5E8B0").s().p("A29BSIBaj5QWLhFVGBFIBQD5QrfB4rfAAQreAArfh4g");
	this.shape_132.setTransform(297,404.1125);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f().s("#322C23").ss(2.6,1,1).p("AylijQSahaULBkIDcErQ3GCD3xiXg");
	this.shape_133.setTransform(297,391.7612);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#A5975E").s().p("A3bB+IE2khQSahaULBkIDcErQqvA9q4AAQshAAsvhRg");
	this.shape_134.setTransform(297,391.7612);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f().s("#352F22").ss(1.8,1,1).p("A/jBMQfrkrfcEh");
	this.shape_135.setTransform(296,398.7229);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f().s("#51472F").ss(2,1,1).p("AhepDQmZEilzGZIlyGuQJjhkJXAAQKCAKJ9B4Il8n+QnBmOn+j7g");
	this.shape_136.setTransform(300.5,319.35);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#FBFFCC").s().p("AgiHCQpWAApkBkIFymuQFymZGakiQH+D7HBGOIF8H+Qp9h4qCgKg");
	this.shape_137.setTransform(300.5,319.35);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f().s("#54452E").ss(1.4,1,1).p("AsprUQHhC/FmGjQEhFSJPH1IocjmQlVnMuqrFg");
	this.shape_138.setTransform(392,333.85);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#A68F58").s().p("AFyHvQlVnMuqrFIBkgyQHgC/FnGjQEhFTJPH0g");
	this.shape_139.setTransform(392,333.85);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f().s("#554A32").ss(1.4,1,1).p("AMgrFQn1AokXE2Qk7GLpIKiIJOi0QFTngM+rPg");
	this.shape_140.setTransform(201,332.35);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#B19B61").s().p("AAUlnQEXk1H1gpIBQAoQs+LPlTHgIpOC0QJIqiE7mLg");
	this.shape_141.setTransform(201,332.35);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f().s("#29261E").ss(2,1,1).p("AhFsuQjvAgh6ASQjVAfiRAoQmNBtjCEEQmGHVmGKeQJChQEahuQCfgvFngaQFPgYGhAAQGgAAFlAYQGAAaDKAvQFoBuHWBGQkZoemjpLQmRmQuhhag");
	this.shape_142.setTransform(298,328.85);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#756A57").s().p("A1jlEQDDkDGMhuQCRgoDVgfQB6gSDvggIDHAAQOhBaGRGQQGiJLEaIeQnWhFlohvQjKgvmAgaQllgZmgABQmhgBlPAZQlnAaifAvQkZBvpDBPQGGqeGGnVg");
	this.shape_143.setTransform(298,328.85);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f().s("#29261E").ss(1.5,1,1).p("AgunuQFmDmipGjQh4FAjbAUQBXjUBJjaQA7lxipiqg");
	this.shape_144.setTransform(508.7155,497.85);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#DAC47C").s().p("AgkBBQA7lwipirIBkgUQFmDmipGjQh4FAjbAUQBXjUBJjag");
	this.shape_145.setTransform(508.7155,497.85);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f().s("#29261E").ss(1.5,1,1).p("ADEnQQmQCqCrHzQBsD6BlAyIg8gKQlyjwBHlTQA8kEE1igg");
	this.shape_146.setTransform(75.4365,495.85);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#E0C77A").s().p("AB0HvQlyjwBHlTQA8kEE1igIAKAoQmQCqCrHzQBsD7BlAxg");
	this.shape_147.setTransform(75.4365,495.85);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f().s("#29261E").ss(2,1,1).p("AkDqGQECDbCNA9IFUAoIAKCqQkNGEl8FLQjcCCgehGQg9hlChjvQB4jwgoi9IkEjcg");
	this.shape_148.setTransform(527,483.0864);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#756A57").s().p("AmZJvQg8hlCgjvQB4jwgoi9IkEjcIDmkYQECDbCNA9IFUAoIAKCqQkNGEl8FLQiPBUg/AAQghAAgLgYg");
	this.shape_149.setTransform(527,483.0864);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f().s("#29261E").ss(2,1,1).p("AGGqAQkhDHiqBlInggoIgKDcQEtFoGsFJQDICWAogyQAegyhajSQigk/B4jcQCgigBagyg");
	this.shape_150.setTransform(57,482.475);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#756A57").s().p("ACqIRQmslJktloIAKjcIHgAoQCqhlEhjHICqEEQhaAyigCgQh4DcCgE/QBaDSgeAyQgKAMgUAAQg8AAiWhwg");
	this.shape_151.setTransform(57,482.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_151},{t:this.shape_150},{t:this.shape_149},{t:this.shape_148},{t:this.shape_147},{t:this.shape_146},{t:this.shape_145},{t:this.shape_144},{t:this.shape_143},{t:this.shape_142},{t:this.shape_141},{t:this.shape_140},{t:this.shape_139},{t:this.shape_138},{t:this.shape_137},{t:this.shape_136},{t:this.shape_135},{t:this.shape_134},{t:this.shape_133},{t:this.shape_132},{t:this.shape_131},{t:this.shape_130},{t:this.shape_129},{t:this.shape_128},{t:this.shape_127},{t:this.shape_126},{t:this.shape_125},{t:this.shape_124},{t:this.shape_123},{t:this.shape_122},{t:this.shape_121},{t:this.shape_120},{t:this.shape_119},{t:this.shape_118},{t:this.shape_117},{t:this.shape_116},{t:this.shape_115},{t:this.shape_114},{t:this.shape_113},{t:this.shape_112},{t:this.shape_111},{t:this.shape_110},{t:this.shape_109},{t:this.shape_108},{t:this.shape_107},{t:this.shape_106},{t:this.shape_105},{t:this.shape_104},{t:this.shape_103},{t:this.shape_102},{t:this.shape_101},{t:this.shape_100},{t:this.shape_99},{t:this.shape_98},{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.instance_3},{t:this.instance_2},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.instance_1},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.instance},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,577,1004.4);


(lib.ciel_fenetre = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {"jour":0,"pluie":2,"crepuscule":3,"nuit":4};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		var _this = this;
		/*
		Arrêter un clip/une vidéo
		Permet d’arrêter la vidéo ou le clip spécifié.
		*/
		_this.stop();
	}
	this.frame_2 = function() {
		var _this = this;
		/*
		Arrêter un clip/une vidéo
		Permet d’arrêter la vidéo ou le clip spécifié.
		*/
		_this.stop();
	}
	this.frame_3 = function() {
		var _this = this;
		/*
		Arrêter un clip/une vidéo
		Permet d’arrêter la vidéo ou le clip spécifié.
		*/
		_this.stop();
	}
	this.frame_4 = function() {
		var _this = this;
		/*
		Arrêter un clip/une vidéo
		Permet d’arrêter la vidéo ou le clip spécifié.
		*/
		_this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2).call(this.frame_2).wait(1).call(this.frame_3).wait(1).call(this.frame_4).wait(1));

	// Calque_1
	this.fond_ciel = new lib.fenetreaicopy2("synched",0);
	this.fond_ciel.name = "fond_ciel";
	this.fond_ciel.setTransform(279.8,355.4,1.8192,1.8196,0,0,0,153.8,203.3);

	this.instance = new lib.fenetreaicopy4("synched",0);
	this.instance.setTransform(276.8,357.75,1.8242,1.841,0,0,0,154.6,202.2);

	this.instance_1 = new lib.fenetreaicopy("synched",0);
	this.instance_1.setTransform(274.85,363.5,1.8193,1.8636,0,0,0,155.4,203.5);

	this.instance_2 = new lib.fenetreaicopy3("synched",0);
	this.instance_2.setTransform(278.65,357.95,1.83,1.83,0,0,0,156.1,203);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.fond_ciel}]}).to({state:[{t:this.fond_ciel},{t:this.instance}]},2).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-7.8,-15.7,572.5999999999999,759.1);


(lib.bouton_ordinateur = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// ordinateur_ai
	this.instance = new lib.btn_ordi();
	this.instance.setTransform(7.9,7.9,1,1,0,0,0,7.9,7.9);
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,15.7,15.7);


(lib.Symbole11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.fleur_rose2();
	this.instance.setTransform(-930.7,-29.35,1,1,0,0,0,280.2,140.2);

	this.instance_1 = new lib.fleur_jaune2();
	this.instance_1.setTransform(-246.85,2.05,1,1,0,0,0,313.1,134.2);

	this.instance_2 = new lib.fleur_rose1();
	this.instance_2.setTransform(297.1,5.95,1,1,0,0,0,276.1,138.1);

	this.instance_3 = new lib.fleur_jaune();
	this.instance_3.setTransform(838.65,1.95,1,1,0,0,0,177.5,142.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbole11, new cjs.Rectangle(-1016.1,-144,2032.3000000000002,288), null);


(lib.Symbole3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.etheritesvg("synched",0);
	this.instance.setTransform(82.95,144.55,0.2886,0.2886,0,0,0,288.4,502.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,168,291.2);


(lib.Prenomai = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// blocs
	this.instance = new lib.porte_droite();
	this.instance.setTransform(661.75,74.95,1,1,0,0,0,209.7,233.8);

	this.instance_1 = new lib.porte_gauche();
	this.instance_1.setTransform(252.8,74.95,1,1,0,0,0,209.7,233.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// lettres
	this.instance_2 = new lib.lettre_e_maj();
	this.instance_2.setTransform(635.75,101.3,1,1,0,0,0,29.8,30.6);

	this.instance_3 = new lib.lettre_n();
	this.instance_3.setTransform(571.45,100.9,1,1,0,0,0,25.6,30.7);

	this.instance_4 = new lib.lettre_i();
	this.instance_4.setTransform(518.65,91.3,1,1,0,0,0,19.6,41);

	this.instance_5 = new lib.lettre_l();
	this.instance_5.setTransform(471.75,81.05,1,1,0,0,0,19.7,51);

	this.instance_6 = new lib.lettre_e_2();
	this.instance_6.setTransform(414.8,100.6,1,1,0,0,0,29.8,30.6);

	this.instance_7 = new lib.lettre_m();
	this.instance_7.setTransform(346.7,100.9,1,1,0,0,0,30.8,30.9);

	this.instance_8 = new lib.lettre_E();
	this.instance_8.setTransform(278.3,81.35,1,1,0,0,0,29.9,50.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(43.2,-158.8,827.5999999999999,467.5);


(lib.etheritesurvol = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Calque_1
	this.instance = new lib.etheritesvg("synched",0);
	this.instance.setTransform(70.25,105,0.2443,0.2443,0,0,0,288.6,502.2);

	this.instance_1 = new lib.Symbole3();
	this.instance_1.setTransform(70.3,104.95,1,1,0,0,0,83,144.5);
	this.instance_1.shadow = new cjs.Shadow("rgba(51,204,255,1)",0,0,9);
	new cjs.ButtonHelper(this.instance_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-23,-49.9,190,312);


// stage content:
(lib.Emeline_VANLEENETypoUnivers = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {page_lettres:0,page_univers:1,page_personnages:2,page_montagnes:3,page_ff:4,"musique FF":1};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,1,2,3,4];
	// timeline functions:
	this.frame_0 = function() {
		var _this = this;
		/*
		Arrêter un clip/une vidéo
		Permet d’arrêter la vidéo ou le clip spécifié.
		*/
		_this.stop();
		var _this = this;
		/*
		Cliquez sur l’occurrence de symbole spécifiée pour exécuter une fonction.
		*/
		_this.lettres_prenom.on('click', function(){
		/*
		Déplace la tête de lecture jusqu’à l’étiquette d’image spécifiée dans le scénario et arrête le clip.
		Ce code peut être utilisé sur le scénario principal ou sur les scénarios des clips.
		*/
		_this.gotoAndStop('page_univers');
		});
	}
	this.frame_1 = function() {
		var _this = this;
		/*
		Cliquez sur l’occurrence de symbole spécifiée pour exécuter une fonction.
		*/
		_this.etherite.on('click', function(){
		/*
		Déplace la tête de lecture jusqu’à l’étiquette d’image spécifiée dans le scénario et arrête le clip.
		Ce code peut être utilisé sur le scénario principal ou sur les scénarios des clips.
		*/
		_this.gotoAndStop('page_personnages');
		});
		var _this = this;
		/*
		Arrêter un clip/une vidéo
		Permet d’arrêter la vidéo ou le clip spécifié.
		*/
		_this.stop();
		playSound("musiquepersonnage_1");
	}
	this.frame_2 = function() {
		var _this = this;
		/*
		Cliquez sur l’occurrence de symbole spécifiée pour exécuter une fonction.
		*/
		_this.btn_laeda.on('click', function(){
		/*
		Déplace la tête de lecture jusqu’à l’étiquette d’image spécifiée dans le scénario et arrête le clip.
		Ce code peut être utilisé sur le scénario principal ou sur les scénarios des clips.
		*/
		createjs.Sound.stop();	
		_this.gotoAndStop('page_ff');
		});
		
		
		var _this = this;
		/*
		Cliquez sur l’occurrence de symbole spécifiée pour exécuter une fonction.
		*/
		_this.btn_randoline.on('click', function(){
		/*
		Déplace la tête de lecture jusqu’à l’étiquette d’image spécifiée dans le scénario et arrête le clip.
		Ce code peut être utilisé sur le scénario principal ou sur les scénarios des clips.
		*/
		createjs.Sound.stop();
		_this.gotoAndStop('page_montagnes');
		});
	}
	this.frame_3 = function() {
		var _this = this;
		/*
		Cliquez sur l’occurrence de symbole spécifiée pour exécuter une fonction.
		*/
		_this.btn_personnages.on('click', function(){
		/*
		Déplace la tête de lecture jusqu’à l’étiquette d’image spécifiée dans le scénario et arrête le clip.
		Ce code peut être utilisé sur le scénario principal ou sur les scénarios des clips.
		*/
		_this.gotoAndStop('page_personnages');
		});
	}
	this.frame_4 = function() {
		var _this = this;
		/*
		Déplace la tête de lecture jusqu’au numéro d’image spécifié dans le scénario et arrête le clip.
		Ce code peut être utilisé sur le scénario principal ou sur les scénarios des clips.
		*/
		_this.ecran_ordi.gotoAndStop(0); // Remise à zéro de la page --> Frame de l'écran ordi à 0
		_this.ciel_fenetre.gotoAndStop(0); // Remise à zéro de la page --> Fenêtre à 0
		_this.btn_ordi.mouseEnabled = true; // Remise à zéro de la page 
		
		/*
		Cliquez sur l’occurrence de symbole spécifiée pour exécuter une fonction.
		*/
		if (!_this.btn_ordi.hasEventListener("click")) { // Si il n'y a pas d'écouteur d'évènement, alors on déroule l'écouteur. Mais si il y en a déjà un, alors on le fait pas. 
		_this.btn_ordi.on('click', function(){
		/*
		Déplace la tête de lecture jusqu’à l’étiquette d’image spécifiée dans le scénario et arrête le clip.
		Ce code peut être utilisé sur le scénario principal ou sur les scénarios des clips.
		*/
		
		_this.ecran_ordi.gotoAndStop('jour');
		_this.ciel_fenetre.gotoAndStop("jour");
		_this.btn_ordi.mouseEnabled = false; // mouseEnabled = savoir si on active la souris ou non 
		});
		
		}
		
		
		var _this = this;
		/*
		Cliquez sur l’occurrence de symbole spécifiée pour exécuter une fonction.
		*/
		if (!_this.ecran_ordi.hasEventListener("click")) {
		_this.ecran_ordi.on('click', function(){
		
		    if (_this.ecran_ordi.currentLabel === "eteint") return; 
		    if (_this.ecran_ordi.currentLabel === "nuit") {
		        _this.ecran_ordi.gotoAndStop("jour"); 
		        _this.ciel_fenetre.gotoAndStop("jour");
		
		    } else {
		/*
		Lire un clip/une vidéo ou le scénario actuel.
		Permet de lire la vidéo ou le clip spécifié.
		*/
		_this.ecran_ordi.play();
		_this.ciel_fenetre.play();
		    }
		});
		}
		
		
		var _this = this;
		/*
		Cliquez sur l’occurrence de symbole spécifiée pour exécuter une fonction.
		*/
		_this.btn_personnages.on('click', function(){
		/*
		Déplace la tête de lecture jusqu’à l’étiquette d’image spécifiée dans le scénario et arrête le clip.
		Ce code peut être utilisé sur le scénario principal ou sur les scénarios des clips.
		*/
		_this.gotoAndStop('page_personnages');
		});
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1).call(this.frame_2).wait(1).call(this.frame_3).wait(1).call(this.frame_4).wait(1));

	// fleurs
	this.movieClip_7 = new lib.Symbole11();
	this.movieClip_7.name = "movieClip_7";
	this.movieClip_7.setTransform(903.85,144.45,1,1,0,0,0,0,388.3);

	this.timeline.addTween(cjs.Tween.get(this.movieClip_7).to({_off:true},1).wait(4));

	// interactivite
	this.lettres_prenom = new lib.Prenomai();
	this.lettres_prenom.name = "lettres_prenom";
	this.lettres_prenom.setTransform(841.75,595.2,2.3212,2.3212,0,0,0,404.4,99.2);
	new cjs.ButtonHelper(this.lettres_prenom, 0, 1, 1);

	this.etherite = new lib.etheritesvg();
	this.etherite.name = "etherite";
	this.etherite.setTransform(962,535.1,1,1,0,0,0,288.5,502.1);
	new cjs.ButtonHelper(this.etherite, 0, 1, 1);

	this.btn_personnages = new lib.etheritesurvol();
	this.btn_personnages.name = "btn_personnages";
	this.btn_personnages.setTransform(1763.7,845.85,0.8718,0.8718);
	new cjs.ButtonHelper(this.btn_personnages, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.lettres_prenom}]}).to({state:[{t:this.etherite}]},1).to({state:[]},1).to({state:[{t:this.btn_personnages,p:{y:845.85}}]},1).to({state:[{t:this.btn_personnages,p:{y:846.4}}]},1).wait(1));

	// fougères
	this.instance = new lib.fougere1();
	this.instance.setTransform(2220.25,298,0.5338,0.5338,0,0,180);

	this.instance_1 = new lib.fougere1();
	this.instance_1.setTransform(-299,298,0.5338,0.5338);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[]},1).wait(4));

	// fond_prenom2
	this.instance_2 = new lib.AdobeStock_2159767553();
	this.instance_2.setTransform(-1,-26,0.4817,0.4817);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true},1).wait(4));

	// fond_prenom
	this.instance_3 = new lib.ClipGroup();
	this.instance_3.setTransform(960.5,534.8,9.6071,9.6071,90,0,0,80.2,100.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({_off:true},1).wait(4));

	// personnages
	this.btn_randoline = new lib.randoline_1();
	this.btn_randoline.name = "btn_randoline";
	this.btn_randoline.setTransform(475.6,599.55,1,1,0,0,0,519.9,693.1);
	new cjs.ButtonHelper(this.btn_randoline, 0, 1, 1);

	this.btn_laeda = new lib.personnage_ff();
	this.btn_laeda.name = "btn_laeda";
	this.btn_laeda.setTransform(1405.25,506.5,1,1,0,0,0,325,531.5);
	new cjs.ButtonHelper(this.btn_laeda, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.btn_laeda},{t:this.btn_randoline}]},2).to({state:[]},1).wait(2));

	// etoiles
	this.instance_4 = new lib.etoile2();
	this.instance_4.setTransform(1683.45,208.45,1,1,0,0,0,32.4,32.4);
	this.instance_4.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_5 = new lib.etoile1();
	this.instance_5.setTransform(1597.3,481.05,1,1,0,0,0,30.4,30.4);
	this.instance_5.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_6 = new lib.etoile5();
	this.instance_6.setTransform(1321.6,157,1,1,0,0,0,38.2,38.2);
	this.instance_6.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_7 = new lib.etoile2();
	this.instance_7.setTransform(1513.15,318.5,1,1,0,0,0,32.4,32.4);
	this.instance_7.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_8 = new lib.etoile3();
	this.instance_8.setTransform(1313.4,384.2,1,1,0,0,0,28.4,28.4);
	this.instance_8.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_9 = new lib.etoile5();
	this.instance_9.setTransform(283.8,505.9,1,1,0,0,0,38.2,38.2);
	this.instance_9.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_10 = new lib.etoile4();
	this.instance_10.setTransform(522.65,349.55,1,1,0,0,0,30.4,30.4);
	this.instance_10.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_11 = new lib.etoile3();
	this.instance_11.setTransform(524.55,134.05,1,1,0,0,0,28.4,28.4);
	this.instance_11.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_12 = new lib.etoile1();
	this.instance_12.setTransform(180.05,132.15,1,1,0,0,0,30.4,30.4);
	this.instance_12.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_13 = new lib.etoile2();
	this.instance_13.setTransform(262.35,272.15,1,1,0,0,0,32.4,32.4);
	this.instance_13.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_14 = new lib.etoile1();
	this.instance_14.setTransform(764.35,400.6,1,1,0,0,0,30.4,30.4);
	this.instance_14.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_15 = new lib.etoile1();
	this.instance_15.setTransform(1597.3,481.05,1,1,0,0,0,30.4,30.4);
	this.instance_15.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_16 = new lib.etoile2();
	this.instance_16.setTransform(1513.2,318.55,0.6198,0.6198,0,0,0,32.4,32.4);
	this.instance_16.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_17 = new lib.etoile3();
	this.instance_17.setTransform(1313.4,384.25,0.5354,0.5354,0,0,0,28.4,28.5);
	this.instance_17.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_18 = new lib.etoile5();
	this.instance_18.setTransform(151.35,559.4,0.5224,0.5224,0,180,0);
	this.instance_18.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_19 = new lib.etoile3();
	this.instance_19.setTransform(666.7,62.15,0.4597,0.4597,0,0,0,28.5,28.5);
	this.instance_19.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_20 = new lib.etoile1();
	this.instance_20.setTransform(180.05,132.15,1,1,0,0,0,30.4,30.4);
	this.instance_20.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.instance_21 = new lib.etoile2();
	this.instance_21.setTransform(150.65,299.85,0.6228,0.6228,0,0,0,32.4,32.4);
	this.instance_21.shadow = new cjs.Shadow("rgba(255,255,204,1)",0,0,4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_13,p:{scaleX:1,scaleY:1,x:262.35,y:272.15}},{t:this.instance_12,p:{x:180.05,y:132.15}},{t:this.instance_11,p:{regX:28.4,regY:28.4,scaleX:1,scaleY:1,x:524.55,y:134.05}},{t:this.instance_10,p:{scaleX:1,scaleY:1,x:522.65,y:349.55}},{t:this.instance_9,p:{scaleX:1,scaleY:1,x:283.8,y:505.9}},{t:this.instance_8,p:{scaleX:1,scaleY:1,x:1313.4,y:384.2}},{t:this.instance_7,p:{x:1513.15,y:318.5}},{t:this.instance_6,p:{x:1321.6,y:157}},{t:this.instance_5,p:{scaleX:1,scaleY:1,x:1597.3,y:481.05}},{t:this.instance_4,p:{scaleX:1,scaleY:1,x:1683.45,y:208.45}}]},1).to({state:[{t:this.instance_21},{t:this.instance_20},{t:this.instance_19,p:{x:666.7,y:62.15}},{t:this.instance_10,p:{scaleX:0.7805,scaleY:0.7805,x:349.9,y:236.1}},{t:this.instance_18,p:{regX:0,regY:0,x:151.35,y:559.4}},{t:this.instance_17,p:{x:1313.4,y:384.25}},{t:this.instance_16,p:{x:1513.2,y:318.55}},{t:this.instance_9,p:{scaleX:0.5224,scaleY:0.5224,x:1321.6,y:157}},{t:this.instance_15,p:{x:1597.3,y:481.05}},{t:this.instance_13,p:{scaleX:0.4311,scaleY:0.4311,x:1683.45,y:208.45}},{t:this.instance_14,p:{x:764.35,y:400.6}},{t:this.instance_7,p:{x:734.9,y:186}},{t:this.instance_6,p:{x:942.6,y:505.9}},{t:this.instance_11,p:{regX:0,regY:0,scaleX:0.3022,scaleY:0.3022,x:942.2,y:254}},{t:this.instance_4,p:{scaleX:0.7156,scaleY:0.7156,x:1092.25,y:137.9}},{t:this.instance_12,p:{x:1096.15,y:417.45}},{t:this.instance_8,p:{scaleX:0.4572,scaleY:0.4572,x:1778.1,y:408.2}},{t:this.instance_5,p:{scaleX:0.749,scaleY:0.749,x:1785.8,y:101}}]},1).to({state:[{t:this.instance_21},{t:this.instance_15,p:{x:127.5,y:104.25}},{t:this.instance_19,p:{x:524.6,y:134.1}},{t:this.instance_10,p:{scaleX:0.7805,scaleY:0.7805,x:332.85,y:194.25}},{t:this.instance_18,p:{regX:38.3,regY:38.2,x:893.55,y:78.6}},{t:this.instance_17,p:{x:1442.75,y:191.75}},{t:this.instance_16,p:{x:1433.35,y:74.65}},{t:this.instance_9,p:{scaleX:0.5224,scaleY:0.5224,x:1321.6,y:157}},{t:this.instance_14,p:{x:1815.15,y:243.75}},{t:this.instance_13,p:{scaleX:0.4311,scaleY:0.4311,x:1683.45,y:208.45}},{t:this.instance_12,p:{x:668.05,y:59.5}},{t:this.instance_7,p:{x:734.9,y:186}},{t:this.instance_6,p:{x:1219.9,y:72.7}},{t:this.instance_11,p:{regX:28.4,regY:28.4,scaleX:0.3022,scaleY:0.3022,x:950.8,y:262.6}},{t:this.instance_4,p:{scaleX:0.7156,scaleY:0.7156,x:341.4,y:73.05}},{t:this.instance_8,p:{scaleX:0.4572,scaleY:0.4572,x:1573.15,y:122.55}},{t:this.instance_5,p:{scaleX:0.749,scaleY:0.749,x:1785.8,y:101}}]},1).to({state:[]},1).wait(1));

	// fond_etherite
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#E6DAFF","#6F68CC","#4879D0","#0D4B84"],[0,0.114,0.298,0.82],0,0,0,0,0,1102.6).s().p("EiWJBVRMAAAiqhMEsSAAAMAAACqhg");
	this.shape.setTransform(960.95,538.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#396F6E","#4879D0","#0D4B84"],[0.114,0.298,0.82],0,961,0,-960.9).s().p("EiXTCWJMAAAksRMEunAAAMAAAEsRg");
	this.shape_1.setTransform(968.4,268);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape}]},1).to({state:[{t:this.shape_1}]},1).to({state:[]},1).wait(2));

	// colline1
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#878E58").s().p("EhdoAkKQJkooJIoXIEDjuQSAv/FwjgIBvg4QCMhHCIhLQG0jyDzjEQBohTCXicQCeiiBQhDQCQh4CkhMQDHhbEMgwQEMgxCug8QCRgyBshGQA0ghB/hmQBzhbBmg8QCohjCRgyQDMhGDwgNQJcggPNFHQO4FAL0BWQG1AyH3gdQENgQC8AfQBdAQAoATMAANBAgg");
	this.shape_2.setTransform(1347.25,851.6574);
	this.shape_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(3).to({_off:false},0).to({_off:true},1).wait(1));

	// colline2
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#525A29").s().p("EhTbgfRQBMApCKAwQEVBgE8AjQPyBxP7oWQI1knJ6gRQIFgPIdCrQGVCAF1DYQEOCcBgBgQA7A7DMB8QDaCED9B+QKYFIFNAJQC3AEEHA+QD3A5EJBfQEGBdDPBoQDZBsBlBcQCtCdGdDIQDQBkCsBFMglpAkFMh+RAAyg");
	this.shape_3.setTransform(475,843.9682);
	this.shape_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(3).to({_off:false},0).to({_off:true},1).wait(1));

	// vagues
	this.instance_22 = new lib.vagues("synched",0);
	this.instance_22.setTransform(1068.5,677.3,1.7394,1,0,0,0,63.9,0);

	this.instance_23 = new lib.vagues("synched",0);
	this.instance_23.setTransform(995.35,766.8,1.7394,1,0,0,0,63.9,0);

	this.instance_24 = new lib.vagues("synched",0);
	this.instance_24.setTransform(806.95,707.5,1.7394,1,0,0,0,63.9,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22}]},3).to({state:[]},1).wait(1));

	// ombre_montagnes
	this.ombre_montagne = new lib.ombre_montagne();
	this.ombre_montagne.name = "ombre_montagne";
	this.ombre_montagne.setTransform(953.05,683.6,1,0.3243,0,180,0,966.9,191.2);
	this.ombre_montagne.alpha = 0.2383;
	this.ombre_montagne._off = true;
	this.ombre_montagne.filters = [new cjs.BlurFilter(6, 6, 1)];
	this.ombre_montagne.cache(-2,-64,1938,500);

	this.timeline.addTween(cjs.Tween.get(this.ombre_montagne).wait(3).to({_off:false},0).to({_off:true},1).wait(1));

	// lac
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#993399").ss(1,1,1).p("AADgBIgFAD");
	this.shape_4.setTransform(1007.925,875.8375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#F487A7").s().p("AHcTeMhS5gkqICEiUMCU3AAAMhD7AnBg");
	this.shape_5.setTransform(960.625,751.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_5},{t:this.shape_4}]},3).to({state:[]},1).wait(1));

	// montagnes1
	this.instance_25 = new lib.montagnes("synched",0);
	this.instance_25.setTransform(958.05,493.85,1,1,0,0,0,966.9,191.3);
	this.instance_25._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(3).to({_off:false},0).to({_off:true},1).wait(1));

	// montagnes2
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#372943").s().p("EiZUAZYIB+0OQBxg+DGhHQGMiNGogoQCngPEQgRQDzgRB3gMQF8gpHdiHQHJiCN5oJQCdhbHvktQFZjRCEhEQCjhTCHABQBwABCAA/ID0CLQClBfCTAwQCXAzCIAjQBJATBkAYQBJAUA3AcQA+AgBbBEQBbBEA7ATQA2ARAugTQAggOA3gyQBOhFAlgcQCBheBmARQBHAMBxBaQBAA0ByB3QBqBwArAfQAdAWA8gwQArgjBLhWIB2iHQA9hBAcgEQBfgOB3AUQCpAcCdBbQBNAtC6A0QBtAfD4A+QDgA7B6AuQCoBAA7BEQA9BGBmgfQBSgYB8hiQArgiC0icQCIh3BMgvQBQgyBohLICYhwQCYhrA0AeQAbAPAuAtIBWBUQB0BrBaAAQBdAACSApQBOAWB7AlIGXkaQGokbBWAAQBSAAHVDBQIODZAQAFQAoAMCCg6QBOgiC+hfQCyhVBrggQCTgsBIAiQA4AbBRA4QBkBFBFAoQEaCgJqDJQElBfEJCBQBDAgBrA2QBWAqA3ASQCIAuChgfQCmggFPiMQI2jrEqjDQCWhhAkgyMAAfAsJg");
	this.shape_6.setTransform(951.125,367.8244);
	this.shape_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(3).to({_off:false},0).to({_off:true},1).wait(1));

	// lune
	this.instance_26 = new lib.moon();
	this.instance_26.setTransform(1057.9,276.3,1,1,0,0,0,135.5,135.5);
	this.instance_26.shadow = new cjs.Shadow("rgba(255,204,255,1)",0,0,35);
	this.instance_26._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(3).to({_off:false},0).to({_off:true},1).wait(1));

	// fond_montagne
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#993399").ss(1,1,1).p("EiYQgAFQAigGAhgGQMOiMNCidQbOlKEihmICTgqQCzgwCigdQIFheCVB9QBNBBBngPQBAgJCegvQCkgmCiAUQDfAbELCHQNFGpH4DvQL7FoB1gIQA4gEA9gmQAkgXBUg+QC9iDEIgrQEsgwDPhFQCJgtFoiKQCRg1Flg9QAMgCKihqQGthDDhg0QE2hIBehNQBWhGDIjMQBzh1ECkIQHgnnBnAAQA7AAByAoQA/AWCkBDQFKCGCJANQBBAHElAaQE4AfENAmQMzB1GcC3QGqC8KxiYQEAg5E7hsQCYg1FaiEQDZhTBtgXQBngWA4AVQAmAPAzA8QBFBQAzAoECYRAd6IhUgBEiXNAcvIhDgB");
	this.shape_7.setTransform(963.2,512.725);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.lf(["#6633FF","rgba(211,69,50,0.867)","rgba(255,255,204,0.729)"],[0.145,0.42,0.576],0,-439.6,0,1481.8).s().p("EgkEA/LQn4jvtFmpQkLiHjfgbQiigUijAmQifAvhAAJQhnAPhMhBQiVh9oGBeQiiAdizAwIiTAqQkiBm7NFKQtDCdsNCMMAAAiEFMEuJAAAMAAABthQgzgohEhQQg0g8gmgPQg3gVhoAWQhtAXjZBTQlaCEiYA1Qk7Bsj/A5QqyCYmpi8Qmdi3szh1QkNgmk4gfIlmghQiIgNlKiGQilhDg/gWQhygog6AAQhnAAnhHnIl1F9QjIDMhWBGQheBNk2BIQjhA0msBDIqvBsQllA9iRA1QloCKiIAtQjPBFksAxQkJAri9CDQhTA+glAXQg8Amg5AEIgFAAQiBAArqlhg");
	this.shape_8.setTransform(962.375,105.1348);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.lf(["#A74F6A","#9C4661","rgba(255,255,204,0.729)"],[0.145,0.392,0.753],0,-1476.2,0,445.2).s().p("EiXEBFkMAAAiLHMEuJABLMAAACJ8g");
	this.shape_9.setTransform(962.375,1141.7625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7}]},3).to({state:[]},1).wait(1));

	// bouton_ordinateur
	this.btn_ordi = new lib.bouton_ordinateur();
	this.btn_ordi.name = "btn_ordi";
	this.btn_ordi.setTransform(1006.7,799.1,2.6318,2.6318,0,0,0,7.9,8);
	this.btn_ordi.shadow = new cjs.Shadow("rgba(255,0,0,1)",0,0,23);
	this.btn_ordi._off = true;

	this.timeline.addTween(cjs.Tween.get(this.btn_ordi).wait(4).to({_off:false},0).wait(1));

	// ordinateur
	this.instance_27 = new lib.ordinateuraicopy("synched",0);
	this.instance_27.setTransform(667.4,549.85,2.1369,2.1369,0,0,0,431.9,243.2);
	this.instance_27._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(4).to({_off:false},0).wait(1));

	// ecran_ordinateur
	this.ecran_ordi = new lib.ecran_ordinateur();
	this.ecran_ordi.name = "ecran_ordi";
	this.ecran_ordi.setTransform(667.9,464,1,1,0,0,0,389.7,286.9);
	this.ecran_ordi._off = true;

	this.timeline.addTween(cjs.Tween.get(this.ecran_ordi).wait(4).to({_off:false},0).wait(1));

	// Smiki
	this.instance_28 = new lib.Smiski2();
	this.instance_28.setTransform(243,-19,0.1582,0.1582);

	this.instance_29 = new lib.Smiski();
	this.instance_29.setTransform(-116,607,0.4268,0.4268);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_29},{t:this.instance_28}]},4).wait(1));

	// plante_ff
	this.instance_30 = new lib.plantesvg();
	this.instance_30.setTransform(107.1,274.7,1,1,0,0,0,203.6,203.1);
	this.instance_30._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(4).to({_off:false},0).wait(1));

	// fenetre
	this.instance_31 = new lib.fenetre();
	this.instance_31.setTransform(1524.6,440.7,1.0553,1.0553,0,0,0,335.1,428.6);
	this.instance_31._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_31).wait(4).to({_off:false},0).wait(1));

	// ciel_fenetre
	this.ciel_fenetre = new lib.ciel_fenetre();
	this.ciel_fenetre.name = "ciel_fenetre";
	this.ciel_fenetre.setTransform(1526.6,425.05,1,1.0124,0,0,0,278.2,366.7);
	this.ciel_fenetre._off = true;

	this.timeline.addTween(cjs.Tween.get(this.ciel_fenetre).wait(4).to({_off:false},0).wait(1));

	// fond_ff
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#7C6863").s().p("EiWSBG3MAAAiNtMEslAAAMAAACNtg");
	this.shape_10.setTransform(961.275,453.475);
	this.shape_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_10).wait(4).to({_off:false},0).wait(1));

	// table_ordi
	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#3F251F").s().p("EiWTAODQgFm8ABnAQAAt9AZgNMEsXAAAIAAcGg");
	this.shape_11.setTransform(959.9977,991.25);
	this.shape_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_11).wait(4).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(661,-153,1559.3000000000002,1740);
// library properties:
lib.properties = {
	id: '15AD0D7A4FE47347A3A2036C144D7748',
	width: 1920,
	height: 1080,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/1/animation_atlas_1.png?1795736829096", id:"animation_atlas_1"},
		{src:"images/1/animation_atlas_2.png?1795736829096", id:"animation_atlas_2"},
		{src:"sounds/1/FinalFantasyXIVPreludeRebirthFinalFantasyXIVOST.mp3?1795736829556", id:"FinalFantasyXIVPreludeRebirthFinalFantasyXIVOST"},
		{src:"sounds/1/musiquepersonnage_1.mp3?1795736829556", id:"musiquepersonnage_1"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['15AD0D7A4FE47347A3A2036C144D7748'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;