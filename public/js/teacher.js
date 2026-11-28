var TeacherManager = function(scene, camera) {
  this.scene = scene;
  this.camera = camera;
  this.teachers = [];
  this.spawnTeachers();
};

TeacherManager.prototype.spawnTeachers = function() {
  var teacherNames = ['Mr. Sharma', 'Ms. Gupta', 'Mr. Rao', 'Ms. Reddy', 'Mr. Singh', 'Ms. Patil', 'Mr. Joshi', 'Ms. Nair'];
  var subjects = ['Maths', 'Science', 'English', 'History', 'Geography', 'Computer', 'Physics', 'Chemistry'];
  var positions = [
    [-30, 1.7, -30], [20, 1.7, -40], [50, 1.7, -20], [-20, 1.7, 30],
    [10, 1.7, 50], [-60, 1.7, 0], [60, 1.7, 0], [0, 1.7, -80],
    [-40, 1.7, 40], [30, 1.7, 40], [-20, 1.7, -40], [40, 1.7, -40]
  ];

  for (var i = 0; i < 10; i++) {
    var idx = Math.floor(Math.random() * teacherNames.length);
    var pos = positions[i % positions.length];
    var t = new THREE.Group();
    t.position.set(pos[0] + (Math.random() - 0.5) * 4, pos[1], pos[2] + (Math.random() - 0.5) * 4);

    var bodyGeo = new THREE.BoxGeometry(0.6, 1.6, 0.6);
    var bodyMat = new THREE.MeshStandardMaterial({ color: 0x4a90e2 });
    var body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 0.8;
    body.castShadow = true;
    t.add(body);

    var headGeo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    var headMat = new THREE.MeshStandardMaterial({ color: 0xffe0bd });
    var head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 1.85;
    head.castShadow = true;
    t.add(head);

    var nameTag = document.createElement('div');
    nameTag.className = 'name-tag';
    nameTag.textContent = teacherNames[idx] + ' - ' + subjects[idx % subjects.length];
    t.userData.nameTag = nameTag;
    document.body.appendChild(nameTag);

    t.userData = {
      interactable: true,
      name: teacherNames[idx],
      type: 'teacher',
      description: teacherNames[idx] + ' teaches ' + subjects[idx % subjects.length] + '. Click to talk.',
      subject: subjects[idx % subjects.length]
    };

    this.scene.add(t);
    this.teachers.push(t);
  }
};

TeacherManager.prototype.update = function(delta) {
  if (!this.camera) return;

  for (var i = 0; i < this.teachers.length; i++) {
    var t = this.teachers[i];
    var nt = t.userData.nameTag;
    if (!nt) continue;

    var vector = new THREE.Vector3().setFromMatrixPosition(t.matrixWorld);
    vector.y += 2.2;
    vector.project(this.camera);

    var x = (vector.x * 0.5 + 0.5) * window.innerWidth;
    var y = (-(vector.y * 0.5) + 0.5) * window.innerHeight;

    nt.style.left = x + 'px';
    nt.style.top = y + 'px';
    nt.style.display = vector.z < 1 && vector.z > -1 ? 'block' : 'none';
  }
};

TeacherManager.prototype.getTeachers = function() {
  return this.teachers;
};