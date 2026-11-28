var Campus = function(scene) {
  this.scene = scene;
  this.interactableObjects = [];
  this.buildings = [];
  this.init();
};

Campus.prototype.init = function() {
  this.createOuterGround();
  this.createPlayground();
  this.createBuildings();
  this.createDecorations();
  console.log('Campus built successfully!');
};

Campus.prototype.getInteractableObjects = function() {
  return this.interactableObjects;
};

Campus.prototype.createOuterGround = function() {
  var groundGeo = new THREE.PlaneGeometry(500, 500);
  var groundMat = new THREE.MeshStandardMaterial({ color: 0x567d46, roughness: 0.9, flatShading: true });
  var ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  ground.userData = { interactable: false, name: 'Campus Ground' };
  this.scene.add(ground);

  var grid = new THREE.GridHelper(500, 50, 0x4a6a3a, 0x567d46);
  this.scene.add(grid);

  var pathGeo = new THREE.PlaneGeometry(480, 12);
  var pathMat = new THREE.MeshStandardMaterial({ color: 0x8b7355, roughness: 0.8 });
  var path = new THREE.Mesh(pathGeo, pathMat);
  path.rotation.x = -Math.PI / 2;
  path.position.set(0, 0.02, 0);
  path.receiveShadow = true;
  this.scene.add(path);

  var path2 = new THREE.Mesh(pathGeo, pathMat);
  path2.rotation.x = -Math.PI / 2;
  path2.position.set(0, 0.02, 0);
  path2.rotation.y = Math.PI / 2;
  path2.receiveShadow = true;
  this.scene.add(path2);
};

Campus.prototype.createPlayground = function() {
  var pgGeo = new THREE.CircleGeometry(28, 32);
  var pgMat = new THREE.MeshStandardMaterial({ color: 0x8b4513, roughness: 0.9 });
  var pg = new THREE.Mesh(pgGeo, pgMat);
  pg.rotation.x = -Math.PI / 2;
  pg.position.set(70, 0.02, 0);
  pg.receiveShadow = true;
  pg.userData = {
    interactable: true,
    name: 'School Playground',
    type: 'sports',
    description: 'The school ground where students play sports, cricket, football and assemble for morning prayer.'
  };
  this.scene.add(pg);
  this.interactableObjects.push(pg);
  this.buildings.push(pg);

  var goalGeo = new THREE.BoxGeometry(8, 2.5, 1);
  var goalMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
  var goal = new THREE.Mesh(goalGeo, goalMat);
  goal.position.set(70, 1.25, 27);
  goal.receiveShadow = true;
  this.scene.add(goal);
};

Campus.prototype.createBuildings = function() {
  var configs = [
    { id: 'main', name: 'Main Building', pos: [-45, 0, -35], size: [34, 16, 26], color: 0xd4a017, type: 'academic', floors: 3, desc: 'Main academic building with classrooms, staff room and principal office.' },
    { id: 'science_lab', name: 'Science Laboratory', pos: [15, 0, -45], size: [20, 10, 18], color: 0x3498db, type: 'lab', floors: 2, desc: 'Science lab for physics, chemistry and biology experiments with equipment.' },
    { id: 'computer_lab', name: 'Computer Laboratory', pos: [45, 0, -25], size: [18, 10, 14], color: 0x2ecc71, type: 'lab', floors: 2, desc: 'Computer lab with modern PCs, internet and digital learning facilities.' },
    { id: 'library', name: 'Library', pos: [-25, 0, 35], size: [26, 12, 22], color: 0x9b59b6, type: 'academic', floors: 2, desc: 'School library with books, study tables, reading rooms and reference section.' },
    { id: 'auditorium', name: 'Auditorium', pos: [0, 0, 55], size: [40, 14, 30], color: 0xe74c3c, type: 'activity', floors: 2, desc: 'School auditorium for assemblies, cultural events, annual day and gatherings.' }
  ];

  var self = this;
  configs.forEach(function(cfg) {
    self.createBuilding(cfg);
  });
};

Campus.prototype.createBuilding = function(cfg) {
  var w = cfg.size[0], h = cfg.size[1], d = cfg.size[2];
  var x = cfg.pos[0], y = cfg.pos[1], z = cfg.pos[2];
  var floors = cfg.floors || 1;
  var floorHeight = h / floors;

  var group = new THREE.Group();
  group.position.set(x, y, z);

  for (var f = 0; f < floors; f++) {
    var floorGeo = new THREE.BoxGeometry(w, floorHeight, d);
    var floorMat = new THREE.MeshStandardMaterial({ color: cfg.color, roughness: 0.7, metalness: 0.1 });
    var floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = f * floorHeight + floorHeight / 2;
    floor.castShadow = true;
    floor.receiveShadow = true;
    floor.userData = {
      interactable: true,
      name: cfg.name + ' - Floor ' + (f + 1),
      type: cfg.type,
      description: cfg.desc + ' Floor ' + (f + 1) + ' of ' + floors + '.',
      floor: f + 1,
      building: cfg.id
    };
    group.add(floor);
    this.interactableObjects.push(floor);

    if (f > 0) {
      var slabGeo = new THREE.BoxGeometry(w + 1, 0.4, d + 1);
      var slabMat = new THREE.MeshStandardMaterial({ color: 0x555555 });
      var slab = new THREE.Mesh(slabGeo, slabMat);
      slab.position.set(0, f * floorHeight, 0);
      slab.receiveShadow = true;
      group.add(slab);
    }
  }

  var roofGeo = new THREE.BoxGeometry(w + 2, 1, d + 2);
  var roofMat = new THREE.MeshStandardMaterial({ color: 0x333333 });
  var roof = new THREE.Mesh(roofGeo, roofMat);
  roof.position.y = h + 0.5;
  roof.castShadow = true;
  roof.receiveShadow = true;
  group.add(roof);

  var winMat = new THREE.MeshStandardMaterial({ color: 0x87CEEB, emissive: 0x4488ff, emissiveIntensity: 0.3, transparent: true, opacity: 0.6 });
  for (var f = 0; f < floors; f++) {
    for (var i = 0; i < 4; i++) {
      var wx = -w/2 + 3 + i * 7;
      var wy = f * floorHeight + floorHeight/2 - 2;
      var wGeo = new THREE.BoxGeometry(2, 2.5, 0.1);
      var w1 = new THREE.Mesh(wGeo, winMat);
      w1.position.set(wx, wy, d/2 + 0.06);
      w1.castShadow = true;
      group.add(w1);

      var w2 = new THREE.Mesh(wGeo, winMat);
      w2.position.set(w/2 + 0.06, wy, -d/2 + 3 + i * 7);
      w2.castShadow = true;
      group.add(w2);
    }
  }

  var doorGeo = new THREE.BoxGeometry(2.5, 4.5, 0.1);
  var doorMat = new THREE.MeshStandardMaterial({ color: 0x5d4037 });
  var door = new THREE.Mesh(doorGeo, doorMat);
  door.position.set(0, floorHeight - 2.5, -d/2 - 0.06);
  door.castShadow = true;
  group.add(door);

  group.userData = {
    interactable: true,
    name: cfg.name,
    type: cfg.type,
    description: cfg.desc,
    building: cfg.id,
    floors: floors
  };
  this.interactableObjects.push(group);

  this.scene.add(group);
  this.buildings.push(group);

  this.createClassrooms(group, cfg, floors, floorHeight, w, d);
};

Campus.prototype.createClassrooms = function(group, cfg, floors, floorHeight, w, d) {
  var classNames = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];
  var ci = 0;

  for (var f = 0; f < floors; f++) {
    var roomsOnFloor = Math.floor(Math.random() * 3) + 2;
    for (var r = 0; r < roomsOnFloor; r++) {
      if (ci >= classNames.length) break;

      var roomGeo = new THREE.BoxGeometry(6, floorHeight * 0.9, 5);
      var roomMat = new THREE.MeshStandardMaterial({ color: 0xffeeaa, roughness: 0.8 });
      var room = new THREE.Mesh(roomGeo, roomMat);

      var rx = (r - roomsOnFloor/2) * 8;
      var ry = f * floorHeight + floorHeight * 0.45;
      var rz = d/2 + 2.6;

      room.position.set(rx, ry, rz);
      room.castShadow = true;
      room.receiveShadow = true;
      room.userData = {
        interactable: true,
        name: classNames[ci] + ' - ' + cfg.name,
        type: 'classroom',
        description: classNames[ci] + ' classroom on floor ' + (f + 1) + ' of ' + cfg.name + '.',
        floor: f + 1,
        building: cfg.id
      };
      group.add(room);
      this.interactableObjects.push(room);
      ci++;
    }
  }
};

Campus.prototype.createDecorations = function() {
  var trees = [
    [-80, 0, -80], [80, 0, -80], [-80, 0, 80], [80, 0, 80],
    [-60, 0, 0], [60, 0, 0], [0, 0, -90], [0, 0, 90],
    [-40, 0, -60], [40, 0, -60]
  ];
  var self = this;
  trees.forEach(function(p) {
    self.createTree(p[0], p[1], p[2]);
  });
  this.createFlagPole(0, 0, -60);
};

Campus.prototype.createTree = function(x, y, z) {
  var treeGroup = new THREE.Group();
  treeGroup.position.set(x, y, z);

  var trunkGeometry = new THREE.CylinderGeometry(0.5, 0.7, 4);
  var trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x5d4037 });
  var trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
  trunk.position.y = 2;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  treeGroup.add(trunk);

  var leavesGeometry = new THREE.ConeGeometry(3, 6, 8);
  var leavesMaterial = new THREE.MeshStandardMaterial({ color: 0x2d5a27 });
  var leaves = new THREE.Mesh(leavesGeometry, leavesMaterial);
  leaves.position.y = 5;
  leaves.castShadow = true;
  leaves.receiveShadow = true;
  treeGroup.add(leaves);

  this.scene.add(treeGroup);
};

Campus.prototype.createFlagPole = function(x, y, z) {
  var poleGroup = new THREE.Group();
  poleGroup.position.set(x, y, z);

  var poleGeometry = new THREE.CylinderGeometry(0.1, 0.1, 12);
  var poleMaterial = new THREE.MeshStandardMaterial({ color: 0x888888 });
  var pole = new THREE.Mesh(poleGeometry, poleMaterial);
  pole.position.y = 6;
  pole.castShadow = true;
  poleGroup.add(pole);

  var flagGeometry = new THREE.PlaneGeometry(4, 3);
  var flagMaterial = new THREE.MeshStandardMaterial({ color: 0xff9933 });
  var flag = new THREE.Mesh(flagGeometry, flagMaterial);
  flag.position.set(2, 7, 0);
  flag.castShadow = true;
  poleGroup.add(flag);

  this.scene.add(poleGroup);
};