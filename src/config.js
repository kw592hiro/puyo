class Config {
    static puyoImageWidth = 40;
    static puyoImageHeight = 40;

    static btnHeight = 50;
    static btnWidth = 50;
    static controlsSideMargin = 10;
    static controlsTopMargin = 65;

    static stageCols = 6;
    static stageRows = 13;
    static stageBackgroundColor = '#11213b';
    static nextBackgroundColor = '#e2a9c8';
    static scoreBackgroundColor = '#24c0bb';
    static yokokuBackgroundColor = '#7e97cc'

    
    // static initialBoard = [
    //     [0, 0, 0, 0, 0, 0],
    //     [0, 0, 0, 0, 0, 0],
    //     [0, 0, 0, 0, 0, 0],
    //     [0, 0, 0, 0, 0, 0],
    //     [0, 0, 0, 0, 0, 0],
    //     [0, 4, 0, 1, 0, 0],
    //     [0, 3, 0, 2, 0, 0],
    //     [0, 2, 0, 3, 0, 0],
    //     [0, 1, 0, 4, 0, 0],
    //     [0, 4, 0, 1, 0, 0],
    //     [0, 3, 0, 2, 0, 0],
    //     [0, 2, 0, 3, 0, 0],
    //     [0, 1, 0, 4, 0, 0]
    // ];

    static puyoColorMax = 5;    // ぷよの色数
    static fallingSpeed  = 10;  // 5;   // 自由落下のスピード
    static erasePuyoCount = 4;  // ぷよが消える連結数
    static comboMax = 19;       // 最大連鎖数
    
    static eraseAnimationFrames = 30;   // ぷよ消去アニメーションのフレーム数
    static comboImageWaitFrames = 15;   // 連鎖数画像表示開始までのフレーム数
    static comboImageExpandFrames = 15; // 連鎖数画像拡大のフレーム数
    static comboImageKeepFrames = 15;   // 連鎖数画像維持のフレーム数
    static comboImageOutFrames = 15;    // 連鎖数画像フェードアウトのフレーム数
    static comboImageMin = 0.5;         // 連鎖数画像の最小サイズ
    static comboImageMax = 1.5;         // 連鎖数画像の最大サイズ
    static zenkeshiDuration = 150;      // 全消しアニメーション時間[msec]

    static playerFallingSpeed = 0.9;    // プレイ中の自由落下スピード
    static playerDownSpeed = 10;        // 高速落下スピード
    static dropFrames = 15;             // 落下をカクカクにするためのフレーム数
    static playerMoveFrames = 10;       // 左右移動のフレーム数
    static playerRotateFrames = 10;     // 回転のフレーム数
    static quickTurnFrames = 10;        // クイックターンのフレーム数
    static clickIntervalMargin = 30     // クイックターン連打のインターバル許容値
    static playerLockDelayFrames = 25;  // 何フレーム接地したらぷよを固定するか

    static flushPeriod = 30;            // 軸ぷよの輪郭と消えるぷよの点滅周期フレーム数
    static flushingAmplitude = 4;       // 自ぷよ落下で消えるぷよの点滅強度 
    static shakePeriod = 10;            // ぷよが震える動きの周期
    static sahkeSideMargin = 0.2;       // ぷよが震え幅が最小になるときのサイドマージン

    static scoreHeight = 33;
    static comboBonusTable = [0, 0, 8, 16, 32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448, 512, 544, 576, 608, 640, 672];
    static pieceBonusTable = [0, 0, 0, 0, 0, 2, 3, 4, 5, 6, 7, 10];
    static colorBonusTable = [0, 0, 3, 6, 12, 24];
    static zenkeshiBonus = 2100;

    static ojamaScore = 70;     // おじゃまぷよ１個発生のスコア
    static yokokuTable = [720, 360, 180, 30, 6, 1]; // 予告ぷよ数

    static batankyuAnimationFrames = 1000;
}
