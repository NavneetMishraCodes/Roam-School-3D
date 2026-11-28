var Player = function(camera, scene) {
  this.camera = camera;
  this.scene = scene;
  this.controls = new PointerLockControls(camera, document.body);
  scene.add(this.controls.getObject());

  this.velocity = new THREE.Vector3();
  this.direction = new THREE.Vector3();
  this.canJump = false;
  this.prevTime = performance.now();

  this.moveFlags = { forward: false, backward: false, left: false, right: false, run: false };

  this.speed = 6.0;
  this.runSpeed = 11.0;
  this.jumpSpeed = 10.0;
  this.gravity = 28.0;
  this.velocity.y = 0;
  this.height = 1.7;

  this.setupKeyboardListeners();
};

Player.prototype.setupKeyboardListeners = function() {
  var self = this;
  var onKeyDown = function(e) {
    switch (e.code) {
      case 'KeyW': self.moveFlags.forward = true; break;
      case 'KeyS': self.moveFlags.backward = true; break;
      case 'KeyA': self.moveFlags.left = true; break;
      case 'KeyD': self.moveFlags.right = true; break;
      case 'ShiftLeft': self.moveFlags.run = true; break;
      case 'Space': if (self.canJump) self.velocity.y += self.jumpSpeed; break;
    }
  };
  var onKeyUp = function(e) {
    switch (e.code) {
      case 'KeyW': self.moveFlags.forward = false; break;
      case 'KeyS': self.moveFlags.backward = false; break;
      case 'KeyA': self.moveFlags.left = false; break;
      case 'KeyD': self.moveFlags.right = false; break;
      case 'ShiftLeft': self.moveFlags.run = false; break;
    }
  };
  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('keyup', onKeyUp);
};

Player.prototype.update = function(delta) {
  if (!this.controls || !this.controls.isLocked) return;

  var time = performance.now();
  var deltaTime = (time - this.prevTime) / 1000;
  this.prevTime = time;

  var currentSpeed = this.moveFlags.run ? this.runSpeed : this.speed;
  this.velocity.y -= this.gravity * deltaTime;

  this.direction.z = Number(this.moveFlags.forward) - Number(this.moveFlags.backward);
  this.direction.x = Number(this.moveFlags.right) - Number(this.moveFlags.left);
  this.direction.normalize();

  var forward = new THREE.Vector3();
  this.camera.getWorldDirection(forward);
  forward.y = 0;
  forward.normalize();
  var right = new THREE.Vector3().crossVectors(this.camera.up, forward).normalize();

  this.controls.moveRight(-this.direction.x * currentSpeed * deltaTime);
  this.controls.moveForward(this.direction.z * currentSpeed * deltaTime);

  var pos = this.controls.getObject().position;
  pos.y += this.velocity.y * deltaTime;

  if (pos.y < this.height) {
    pos.y = this.height;
    this.velocity.y = 0;
    this.canJump = true;
  } else {
    this.canJump = false;
  }
};