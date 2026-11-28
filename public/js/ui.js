var UI = function() {
  this.instructionsModal = document.getElementById('instructions-modal');
  this.startBtn = document.getElementById('start-game-btn');
  this.locationInfo = document.getElementById('location-info');
  this.locationName = document.getElementById('location-name');
  this.locationContent = document.getElementById('location-content');
  this.closeBtn = document.getElementById('close-location');
  this.interactableObjects = [];

  this.setupEventListeners();
};

UI.prototype.setInteractableObjects = function(objects) {
  this.interactableObjects = objects;
};

UI.prototype.setupEventListeners = function() {
  var self = this;
  if (this.closeBtn) {
    this.closeBtn.addEventListener('click', function() {
      self.hideLocationInfo();
    });
  }
  if (this.locationInfo) {
    this.locationInfo.addEventListener('click', function(e) {
      if (e.target === self.locationInfo) {
        self.hideLocationInfo();
      }
    });
  }
};

UI.prototype.showInstructions = function() {
  if (this.instructionsModal) {
    this.instructionsModal.style.display = 'flex';
  }
};

UI.prototype.hideInstructions = function() {
  if (this.instructionsModal) {
    this.instructionsModal.style.display = 'none';
  }
};

UI.prototype.showLocationInfo = function(data) {
  if (!this.locationInfo || !this.locationName || !this.locationContent) return;

  this.locationName.textContent = data.name || 'Unknown Location';
  var html = '<p><strong>Type:</strong> ' + (data.type || 'unknown') + '</p>';
  if (data.description) {
    html += '<p>' + data.description + '</p>';
  }
  if (data.subject) {
    html += '<p><strong>Subject:</strong> ' + data.subject + '</p>';
  }
  if (data.floor) {
    html += '<p><strong>Floor:</strong> ' + data.floor + '</p>';
  }
  if (data.building) {
    html += '<p><strong>Building:</strong> ' + data.building + '</p>';
  }
  html += '<p><em>Walk around and explore Doon Public School campus.</em></p>';
  this.locationContent.innerHTML = html;
  this.locationInfo.style.display = 'block';
};

UI.prototype.hideLocationInfo = function() {
  if (this.locationInfo) {
    this.locationInfo.style.display = 'none';
  }
};