const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#a0d8f1',
    scene: {
        preload: preload,
        create: create
    }
};

let game = new Phaser.Game(config);

function preload() {
    this.load.image('confetti', 'assets/confetti.png');
}

function create() {
    this.add.text(200, 250, 'مرحباً بك في لعبة الموقع!', { fontSize: '32px', fill: '#000' });
}
