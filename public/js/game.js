// ============================================
// POINTERLOCKCONTROLS (Inline - No CDN dependency)
// ============================================

var PointerLockControls = function ( camera, domElement ) {
  this.camera = camera;
  this.domElement = domElement || document.body;
  this.isLocked = false;

  var scope = this;

  this.lock = function () {
    this.domElement.requestPointerLock();
  };

  this.unlock = function () {
    document.exitPointerLock();
  };

  this.getObject = function () {
    return this.camera;
  };

  this.moveRight = function ( distance ) {
    var direction = new THREE.Vector3();
    camera.getWorldDirection( direction );
    direction.crossVectors( camera.up, direction ).normalize();
    direction.multiplyScalar( -distance );
    camera.position.x += direction.x;
    camera.position.z += direction.z;
  };

  this.moveForward = function ( distance ) {
    var direction = new THREE.Vector3();
    camera.getWorldDirection( direction );
    direction.y = 0;
    direction.normalize();
    direction.multiplyScalar( distance );
    camera.position.x += direction.x;
    camera.position.z += direction.z;
  };

  document.addEventListener( 'pointerlockchange', function () {
    scope.isLocked = document.pointerLockElement === scope.domElement;
  } );
};

var SchoolGame = function() {
  this.scene = null;
  this.camera = null;
  this.renderer = null;
  this.controls = null;
  this.clock = null;
  this.campus = null;
  this.player = null;
  this.ui = null;
  this.teacherManager = null;
  this.isPlaying = false;
  this.raycaster = new THREE.Raycaster();
  this.mouse = new THREE.Vector2();
  this.interactableObjects = [];
  this.loadingScreen = document.getElementById('loading-screen');
  this.loadingProgress = document.getElementById('loading-progress');
  this.progressFill = document.getElementById('progress-fill');
};

SchoolGame.prototype.init = function() {
  var self = this;
  try {
    if (typeof THREE === 'undefined') {
      throw new Error('Three.js not loaded');
    }
    this.setProgress(10, 'Setting up 3D scene...');
    this.setupScene();
    this.setProgress(30, 'Building campus...');
    this.campus = new Campus(this.scene);
    this.interactableObjects = this.campus.getInteractableObjects();
    this.setProgress(50, 'Spawning player...');
    this.player = new Player(this.camera, this.scene);
    this.setProgress(60, 'Adding teachers...');
    this.teacherManager = new TeacherManager(this.scene, this.camera);
    this.setProgress(70, 'Setting up UI...');
    this.ui = new UI();
    var allInteractable = this.interactableObjects.concat(this.teacherManager.getTeachers());
    this.ui.setInteractableObjects(allInteractable);
    this.interactableObjects = allInteractable;
    this.setProgress(80, 'Configuring controls...');
    this.setupInput();
    this.setProgress(90, 'Starting game loop...');
    this.clock = new THREE.Clock();
    this.animate();
    setTimeout(function() {
      self.loadingScreen.style.opacity = '0';
      setTimeout(function() {
        self.loadingScreen.style.display = 'none';
        self.ui.showInstructions();
      }, 500);
    }, 1200);
    this.isPlaying = true;
    console.log('Doon Public School 3D Game ready!');
  } catch (error) {
    console.error('Error initializing game:', error);
    if (this.loadingProgress) this.loadingProgress.textContent = 'Error: ' + error.message;
  }
};

SchoolGame.prototype.setupScene = function() {
  var container = document.getElementById('canvas-container');
  this.scene = new THREE.Scene();
  this.scene.background = new THREE.Color(0x87CEEB);
  this.scene.fog = new THREE.Fog(0x87CEEB, 50, 300);
  this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  this.camera.position.set(0, 2, 0);
  this.renderer = new THREE.WebGLRenderer({ antialias: true });
  this.renderer.setSize(window.innerWidth, window.innerHeight);
  this.renderer.setPixelRatio(window.devicePixelRatio);
  this.renderer.shadowMap.enabled = true;
  this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(this.renderer.domElement);
  var ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  this.scene.add(ambientLight);
  var directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
  directionalLight.position.set(50, 100, 50);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.width = 2048;
  directionalLight.shadow.mapSize.height = 2048;
  directionalLight.shadow.camera.near = 0.5;
  directionalLight.shadow.camera.far = 500;
  directionalLight.shadow.camera.left = -100;
  directionalLight.shadow.camera.right = 100;
  directionalLight.shadow.camera.top = 100;
  directionalLight.shadow.camera.bottom = -100;
  this.scene.add(directionalLight);
  var hemiLight = new THREE.HemisphereLight(0x87CEEB, 0x444444, 0.5);
  hemiLight.position.set(0, 100, 0);
  this.scene.add(hemiLight);
  var self = this;
  window.addEventListener('resize', function() {
    self.onWindowResize();
  });
};

SchoolGame.prototype.setupInput = function() {
  var self = this;
  var btn = document.getElementById('start-game-btn');
  if (btn) {
    btn.addEventListener('click', function() {
      self.ui.hideInstructions();
      if (self.controls) self.controls.lock();
    });
  }
  document.addEventListener('keydown', function(e) {
    if (e.code === 'KeyE' && self.isPlaying) {
      self.checkInteraction();
    }
    if (e.code === 'Escape' && self.controls && self.controls.isLocked) {
      self.controls.unlock();
    }
  });
  document.addEventListener('mousemove', function(e) {
    if (!self.isPlaying || !self.controls || !self.controls.isLocked) return;
    self.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    self.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  });
};

SchoolGame.prototype.checkInteraction = function() {
  this.raycaster.setFromCamera(this.mouse, this.camera);
  var intersects = this.raycaster.intersectObjects(this.interactableObjects);
  if (intersects.length > 0) {
    var obj = intersects[0].object;
    var ud = obj.userData;
    if (ud && ud.interactable) {
      this.ui.showLocationInfo(ud);
    }
  }
};

SchoolGame.prototype.onWindowResize = function() {
  if (!this.camera || !this.renderer) return;
  this.camera.aspect = window.innerWidth / window.innerHeight;
  this.camera.updateProjectionMatrix();
  this.renderer.setSize(window.innerWidth, window.innerHeight);
};

SchoolGame.prototype.animate = function() {
  var self = this;
  requestAnimationFrame(function() { self.animate(); });
  var delta = this.clock.getDelta();
  if (this.isPlaying && this.controls && this.controls.isLocked) {
    this.player.update(delta);
  }
  if (this.teacherManager) {
    this.teacherManager.update(delta);
  }
  if (this.isPlaying && this.controls && this.controls.isLocked) {
    this.raycaster.setFromCamera(this.mouse, this.camera);
    var intersects = this.raycaster.intersectObjects(this.interactableObjects);
    var prompt = document.getElementById('interaction-prompt');
    if (intersects.length > 0) {
      if (prompt) prompt.classList.add('visible');
    } else {
      if (prompt) prompt.classList.remove('visible');
    }
  }
  this.renderer.render(this.scene, this.camera);
};

SchoolGame.prototype.setProgress = function(pct, text) {
  if (this.progressFill) this.progressFill.style.width = pct + '%';
  if (this.loadingProgress) this.loadingProgress.textContent = text;
  console.log('[' + pct + '%] ' + text);
};