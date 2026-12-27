class Player {
    static centerPuyoColor = 0;
    static rotatingPuyoColor = 0;
    static playerPuyoStatus = null;
    static centerPuyoElement = null;
    static rotatingPuyoElement = null;
    static centerPositionElement = null;
    static rotatingPositionElement = null;
    static centerEdgeElement = null;
    static topRowPuyos = null;
    static flushPuyoList = null;
    static shakePlayerPuyoInfo =null;
    static shakeStartFrame = 0;
    static groundedFrame = 0;
    static keyStatus = null;
    static moveStartFrame = 0;
    static rotateStartFrame = 0;
    static quickStartFrame = 0;
    static moveSource = 0;
    static moveDestination = 0;
    static rotateBeforeLeft = 0;
    static rotateAfterLeft = 0;
    static rotateFromRotation = 0;
    static dummyQtTop = 0;
    static groundedFlag = false;
    static clickStartFrame = 0;

    static initialize() {
        //
        Player.keyStatus = {
            right: false,
            left: false,
            down: false,
            ccw: false,
            cw: false,
            quick: false,

            doubleClick: 0
        };

        // 積んであるぷよの最上段の配列
        Player.topRowPuyos = [];

        // 自ぷよの落下により消えるぷよのリスト
        Player.flushPuyoList = [];

        //
        document.addEventListener("keydown", (event) => {
            //
            switch (event.key) {
                case "ArrowLeft":
                    Player.keyStatus.left = true;
                    event.preventDefault();
                    return;
                case "ArrowUp":
                    Player.keyStatus.ccw = true;
                    event.preventDefault();
                    return;
                case "ArrowRight":
                    Player.keyStatus.right = true;
                    event.preventDefault();
                    return;
                case "ArrowDown":
                    Player.keyStatus.down = true;
                    event.preventDefault();
                    return;
            }
        });
        document.addEventListener("keyup", (event) => {
            //
            switch (event.key) {
                case "ArrowLeft":
                    Player.keyStatus.left = false;
                    event.preventDefault();
                    return;
                case "ArrowUp":
                    Player.keyStatus.ccw = false;
                    event.preventDefault();
                    return;
                case "ArrowRight":
                    Player.keyStatus.right = false;
                    event.preventDefault();
                    return;
                case "ArrowDown":
                    Player.keyStatus.down = false;
                    event.preventDefault();
                    return;
            }
        });

    // Pointer Eventを用いて、PC・スマホ両対応
        document.getElementById("btnLeft").addEventListener("pointerdown", () => {
            Player.keyStatus.left = true;
            document.preventDefault;
        });

        document.getElementById("btnLeft").addEventListener("pointerup", () => {
            Player.keyStatus.left = false;
            document.preventDefault;
        });

        document.getElementById("btnLeft").addEventListener("pointercancel", () => {
            Player.keyStatus.left = false;
            document.preventDefault;
        });

        document.getElementById("btnRight").addEventListener("pointerdown", () => {
            Player.keyStatus.right = true;
            document.preventDefault;
        });

        document.getElementById("btnRight").addEventListener("pointerup", () => {
            Player.keyStatus.right = false;
            document.preventDefault;
        });

        document.getElementById("btnRight").addEventListener("pointercancel", () => {
            Player.keyStatus.right = false;
            document.preventDefault;
        });

        document.getElementById("btnDown").addEventListener("pointerdown", () => {
            Player.keyStatus.down = true;
            document.preventDefault;
        });

        document.getElementById("btnDown").addEventListener("pointerup", () => {
            Player.keyStatus.down = false;
            document.preventDefault;
        });

        document.getElementById("btnDown").addEventListener("pointercancel", () => {
            Player.keyStatus.down = false;
            document.preventDefault;
        });

        document.getElementById("btnCcw").addEventListener("pointerdown", () => {
            Player.keyStatus.ccw = true;
            document.preventDefault;
        });

        document.getElementById("btnCcw").addEventListener("pointerup", () => {
            Player.keyStatus.ccw = false;
            document.preventDefault;
        });

        document.getElementById("btnCcw").addEventListener("pointercancel", () => {
            Player.keyStatus.ccw = false;
            document.preventDefault;
        });

        document.getElementById("btnCw").addEventListener("pointerdown", () => {
            Player.keyStatus.cw = true;
            document.preventDefault;
        });

        document.getElementById("btnCw").addEventListener("pointerup", () => {
            Player.keyStatus.cw = false;
            document.preventDefault;
        });

        document.getElementById("btnCw").addEventListener("pointercancel", () => {
            Player.keyStatus.cw = false;
            document.preventDefault;
        });

        document.getElementById("btnQuick").addEventListener("pointerdown", () => {
            Player.keyStatus.quick = true;
            document.preventDefault;
        });

        document.getElementById("btnQuick").addEventListener("pointerup", () => {
            Player.keyStatus.quick = false;
            document.preventDefault;
        });

        document.getElementById("btnQuick").addEventListener("pointercancel", () => {
            Player.keyStatus.quick = false;
            document.preventDefault;
        });
    }

    //
    static createPlayerPuyo(frame) {


        console.log(Stage.puyoCount);

        
        //
        // if (Stage.getPuyoInfo(2, 0)) {
        if (Stage.getPuyoInfo(2, 1)) {
            //
            return false;
        }

        //
        const nextPuyoColors = Stage.getNextPuyoColors();
        Player.centerPuyoColor = nextPuyoColors[0];
        Player.rotatingPuyoColor = nextPuyoColors[1];

        // 自ぷよの落下位置表示の画像を追加（自ぷよより背面なので、先に処理）
        Player.centerPositionElement = GameImage.getPositionImage(Player.centerPuyoColor);
        Player.rotatingPositionElement = GameImage.getPositionImage(Player.rotatingPuyoColor);
        Stage.stageElement.appendChild(Player.centerPositionElement);
        Stage.stageElement.appendChild(Player.rotatingPositionElement);
        //
        Player.centerPuyoElement = GameImage.getPuyoImage(Player.centerPuyoColor);
        Player.centerEdgeElement = GameImage.getEdgeImage(Player.centerPuyoColor);
        Player.rotatingPuyoElement = GameImage.getPuyoImage(Player.rotatingPuyoColor);
        Stage.stageElement.appendChild(Player.centerEdgeElement);
        Stage.stageElement.appendChild(Player.centerPuyoElement);
        Stage.stageElement.appendChild(Player.rotatingPuyoElement);

        //
        Player.playerPuyoStatus = {
            x: 2,
            y: 0,
            left: 2 * Config.puyoImageWidth,
            top: 0 * Config.puyoImageHeight,
            dx: 0,
            dy: -1,
            rotation: 90
        };
        // 自ぷよの初期化
        Player.groundedFrame = 0;
        Player.groundedFlag = false;
        controllingState = {    // 横移動・回転状態を初期化
            moving: false,
            rotating: 0
        }
        Player.keyStatus.doubleClick = 0;   // クイックターンのためのダブルクリックフラグをリセット
        Player.flushPuyoList = [];          // 自ぷよ落下で消えるぷよリスト
        Player.shakePlayerPuyoInfo = {      // 接地して震えるぷよの情報
            centerPuyo: false,
            rotatingPuyo: false
        }
        Player.shakeStartFrame = 0;

        // 自ぷよ発生時の盤面で積んであるぷよの最上段を検索
        Player.searchTopPuyo();

        //
        Player.setPlayerPuyoPosition(frame);

        return true;
    }

    // 自ぷよ落下位置を示すため、各列最上段のぷよ位置を記憶
    static searchTopPuyo() {
        
        for (let col = 0; col < Config.stageCols; col++) {
            let row = Config.stageRows - 1;
            let flag = false;

            while (!flag) {
                if (Stage.getPuyoInfo(col, row) != null) {
                    row--;
                } else {
                    Player.topRowPuyos[col] = row;
                    flag = true;
                }
            }
        }
    }

    //
    static setPlayerPuyoPosition(currentFrame) {
        const elapsedFrame = currentFrame - Player.shakeStartFrame;
        let sideScaleCenter = Config.sahkeSideMargin * (1-elapsedFrame/(4 * Config.shakePeriod)) * Math.sin(2 * Math.PI * elapsedFrame / Config.shakePeriod)

        // 軸ぷよの振動状態に対応して座標と画像サイズを指定
        if (!Player.shakePlayerPuyoInfo.centerPuyo || (elapsedFrame >= Config.shakePeriod * 2)) {
            sideScaleCenter = 0;
        }

        Player.centerPuyoElement.style.left = Player.playerPuyoStatus.left - Config.puyoImageWidth * sideScaleCenter + "px";
        Player.centerPuyoElement.style.width = Config.puyoImageWidth * (1 + sideScaleCenter * 2) + "px";
        Player.centerPuyoElement.style.top = Player.playerPuyoStatus.top + Config.puyoImageHeight * sideScaleCenter + "px";
        Player.centerPuyoElement.style.height = Config.puyoImageHeight * (1 - sideScaleCenter) + "px";

        Player.centerEdgeElement.style.left = Player.playerPuyoStatus.left - Config.puyoImageWidth * (sideScaleCenter + 0.1) + "px";
        Player.centerEdgeElement.style.width = Config.puyoImageWidth * (1 + (sideScaleCenter + 0.1) * 2) + "px";
        Player.centerEdgeElement.style.top = Player.playerPuyoStatus.top + Config.puyoImageHeight * (sideScaleCenter - 0.1) + "px";
        Player.centerEdgeElement.style.height = Config.puyoImageHeight * (1 - (sideScaleCenter - 0.2)) + "px";

        // 軸ぷよの輪郭線を点滅させる
        Player.centerEdgeElement.style.opacity = (1 + Math.sin(2 * Math.PI * currentFrame / Config.flushPeriod)) / 2;

        //子ぷよの振動状態に対応して座標と画像サイズを指定
        let sideScaleRotating = Config.sahkeSideMargin * (1-elapsedFrame/(4 * Config.shakePeriod)) * Math.sin(2 * Math.PI * elapsedFrame / Config.shakePeriod)
        if (!Player.shakePlayerPuyoInfo.rotatingPuyo || (elapsedFrame >= Config.shakePeriod * 2)) {
            sideScaleRotating = 0;
        }

        const x = Player.playerPuyoStatus.left + Math.cos(Player.playerPuyoStatus.rotation * Math.PI / 180) * Config.puyoImageWidth;
        const y = Player.playerPuyoStatus.top - Math.sin(Player.playerPuyoStatus.rotation * Math.PI / 180) * Config.puyoImageHeight;

        Player.rotatingPuyoElement.style.left = x - Config.puyoImageWidth * sideScaleRotating + "px";
        Player.rotatingPuyoElement.style.width = Config.puyoImageWidth * (1 + sideScaleRotating * 2) + "px";
        Player.rotatingPuyoElement.style.top = y + Config.puyoImageHeight * sideScaleRotating + "px";
        Player.rotatingPuyoElement.style.height = Config.puyoImageHeight * (1 - sideScaleRotating) + "px";

        // 自ぷよの落下位置を表示
        const cx = Player.playerPuyoStatus.x;
        const rx = cx + Player.playerPuyoStatus.dx;
        let cy = Player.topRowPuyos[cx];
        let ry = Player.topRowPuyos[rx];
                
        if (Player.playerPuyoStatus.dy === 1) {
            // 子ぷよが下の場合、軸ぷよの落下表示の高さを１段上げる
            cy--;
        } else if (Player.playerPuyoStatus.dy === -1) {
            // 子ぷよが上の場合、子ぷよの落下表示の高さを1段上げる
            ry--;
        }

        Player.centerPositionElement.style.left = cx * Config.puyoImageWidth + "px";
        Player.centerPositionElement.style.top = cy * Config.puyoImageHeight + "px";
        Player.rotatingPositionElement.style.left = rx * Config.puyoImageWidth + "px";
        Player.rotatingPositionElement.style.top = ry * Config.puyoImageHeight + "px";

        // 自ぷよが今の位置で落下した場合に消えるぷよを点滅
        if (Stage.checkflushingPuyo(cx, cy, rx, ry)) {
            Player.flushPuyoList = Stage.flushingPuyoList;
            for  (const flushPuyo of Player.flushPuyoList) {
                flushPuyo.puyoInfo.element.style.opacity
                = (Config.flushingAmplitude + Math.sin(2 * Math.PI * frame / Config.flushPeriod)) / (Config.flushingAmplitude + 1);
            }
        } else {
            // 一度点滅したぷよが、自ぷよの移動によって消去対象から外れた場合、透明度を1に戻す
            for  (const flushPuyo of Player.flushPuyoList) {
                flushPuyo.puyoInfo.element.style.opacity = 1;
            }
        }
    }

    //
    static dropPlayerPuyo(frame, isPressingDown) {
        let {x, y, dx, dy} = Player.playerPuyoStatus;

        //
        if (!Stage.getPuyoInfo(x, y+1) && !Stage.getPuyoInfo(x+dx, y+dy+1)) {
            // 数フレームに1回、ぷよを落下させ、カクカク落下
            if (frame % Config.dropFrames === 0) {
                Player.playerPuyoStatus.top += Config.playerFallingSpeed * Config.dropFrames;
            }
            
            if (isPressingDown) {
                Player.playerPuyoStatus.top += Config.playerDownSpeed;
            }
            //
            if (Math.floor(Player.playerPuyoStatus.top / Config.puyoImageHeight) != y) {
                 //
                y += 1;
                Player.playerPuyoStatus.y = y;
                //
                if (Player.keyStatus.down) {
                    Score.addScore(1);
                }
                //
                if (!Stage.getPuyoInfo(x, y+1) && !Stage.getPuyoInfo(x+dx, y+dy+1)) {
                    //
                    // Player.groundedFrame = 0;
                    Player.groundedFlag = false;
                    return false;
                } else {
                    //
                    Player.playerPuyoStatus.top = y * Config.puyoImageHeight;
                    // Player.groundedFrame = 1;
                    Player.groundedFlag = true;
                    // 震え始めのフレームを記録
                    Player.shakeStartFrame = frame;
                    return false;
                }
            } else {
                //
                Player.groundedFlag = false;
                return false;
            }
        } else {
            //
            // if (Player.groundedFrame === 0) {
            if (!Player.groundedFlag) {
                //
                // Player.groundedFrame = 1;
                Player.groundedFlag = true;
                // 震え始めのフレームを記録
                Player.shakeStartFrame = frame;
                return false;
            } else {
                // 接地時間計測
                // Player.groundedFrame++;

                // 下ボタンで高速接地
                if (isPressingDown) {
                    Player.groundedFrame +=5;
                }

                // 接地フラグがtrueかつ
                // (1) 軸ぷよが接地の場合：震わせるリストに追加・接地時間加算
                if (Stage.getPuyoInfo(x, y + 1)) {
                    Player.shakePlayerPuyoInfo.centerPuyo = true;

                    // 子ぷよが軸ぷよの上の場合、子ぷよも加える
                    if (Player.playerPuyoStatus.dy === -1) {
                        Player.shakePlayerPuyoInfo.rotatingPuyo = true;
                    }

                    // Player.groundedFrame++;
                }
                // (2) 子ぷよが接地の場合：震わせるリストに追加・接地時間加算
                if (Stage.getPuyoInfo(x + dx, y + dy + 1)) {
                    Player.shakePlayerPuyoInfo.rotatingPuyo = true;

                    // 軸ぷよが子ぷよの上の場合、軸ぷよも加える
                    if (Player.playerPuyoStatus.dy === 1) {
                        Player.shakePlayerPuyoInfo.centerPuyo = true;
                    }
                    
                    // Player.groundedFrame++;
                }

                // 軸ぷよが下 or 子ぷよの角度が240～300degのときに接地時間を加算
                if (((Player.playerPuyoStatus.rotation >= 0) && (Player.playerPuyoStatus.rotation <= 180)) || ((Player.playerPuyoStatus.rotation >= 240) && (Player.playerPuyoStatus.rotation <= 300))) {
                    Player.groundedFrame++;
                }
                // Player.groundedFrame++;

                if (Player.groundedFrame > Config.playerLockDelayFrames) {
                    //
                    return true;
                } else {
                    return false;
                }
            }
        }
    }

    // クイックターン用の自由落下
    static dropPlayerPuyoQT(frame, isPressingDown) {
        let {x, y} = Player.playerPuyoStatus;

        //
        // if (!Stage.getPuyoInfo(x, y+1) && !Stage.getPuyoInfo(x, y+dy+1)) {
        if (!Stage.getPuyoInfo(x, y+1)) {
            // 数フレームに1回、ぷよを落下させ、カクカク落下
            if (frame % Config.dropFrames === 0) {
                Player.dummyQtTop += Config.playerFallingSpeed * Config.dropFrames;
            }
            
            if (isPressingDown) {
                Player.dummyQtTop += Config.playerDownSpeed;
            }
            //
            if (Math.floor(Player.dummyQtTop / Config.puyoImageHeight) != (y-1)) {
                 //
                y += 1;
                Player.playerPuyoStatus.y = y;
                //
                if (Player.keyStatus.down) {
                    Score.addScore(1);
                }
                //
                // if (!Stage.getPuyoInfo(x, y+1) && !Stage.getPuyoInfo(x, y+dy+1)) {
                if (!Stage.getPuyoInfo(x, y+1)) {
                    //
                    // Player.groundedFrame = 0;
                    Player.groundedFlag = false;
                    return false;
                } else {
                    //
                    Player.dummyQtTop = y * Config.puyoImageHeight;
                    // Player.groundedFrame = 1;
                    Player.groundedFlag = true;
                    // 震え始めのフレームを記録
                    Player.shakeStartFrame = frame;
                    return false;
                }
            } else {
                //
                // Player.groundedFrame = 0;
                Player.groundedFlag = false;
                return false;
            }
        } else {
            //
            // if (Player.groundedFrame === 0) {
            if (!Player.groundedFlag) {
                //
                // Player.groundedFrame = 1;
                Player.groundedFlag = true;
                // 震え始めのフレームを記録
                Player.shakeStartFrame = frame;
                return false;
            } else {
                // 接地時間計測
                // Player.groundedFrame++;

                // 下ボタンで高速接地
                if (isPressingDown) {
                    Player.groundedFrame +=5;
                }

                // 震える処理のためにフラグを立てる
                Player.shakePlayerPuyoInfo.centerPuyo = true;
                Player.shakePlayerPuyoInfo.rotatingPuyo = true;

                // 軸ぷよが下 or 子ぷよの角度が240～300degのときに接地時間を加算
                if (((Player.playerPuyoStatus.rotation >= 0) && (Player.playerPuyoStatus.rotation <= 180)) || ((Player.playerPuyoStatus.rotation >= 240) && (Player.playerPuyoStatus.rotation <= 300))) {
                    Player.groundedFrame++;
                }
                // Player.groundedFrame++;
                if (Player.groundedFrame > Config.playerLockDelayFrames) {
                    //
                    return true;
                } else {
                    return false;
                }
            }
        }
    }


    // 横移動ルーチン
    static detectMove() {
        // let canMove = false;

        // 横移動ボタンが押された場合の処理
        if (Player.keyStatus.right || Player.keyStatus.left) {
            //
            const mx = (Player.keyStatus.right) ? 1 : -1;
            const cx = Player.playerPuyoStatus.x;
            const cy = Player.playerPuyoStatus.y;
            const rx = cx + Player.playerPuyoStatus.dx;
            const ry = cy + Player.playerPuyoStatus.dy;

            //
            let canMove = true;
            // canMove = true;

            //
            if (Stage.getPuyoInfo(cx + mx, cy)) {
                //
                canMove = false;
            }
            //
            if (Stage.getPuyoInfo(rx + mx, ry)) {
                //
                canMove = false;
            }
            //
            // if (Player.groundedFrame === 0) {
            if (!Player.groundedFlag) {
                //
                if (Stage.getPuyoInfo(cx + mx, cy + 1)) {
                    //
                    canMove = false;
                }
                //
                if (Stage.getPuyoInfo(rx + mx, ry+1)) {
                    //
                    canMove = false;
                }
            }

            if (canMove) {
                //
                Player.moveStartFrame = frame;
                Player.moveSource = cx * Config.puyoImageWidth;
                Player.moveDestination = (cx + mx) *  Config.puyoImageWidth;
                Player.playerPuyoStatus.x += mx;
                // return "moving";

                controllingState.moving = true;
            }
        }
    }

    // 回転ルーチン
    static detectRotate() {
        let canRotate = false;

        // クイックターンフラグが立っていない場合に回転可能かチェック
        if (Player.keyStatus.doubleClick === 0) {
            // 回転ボタンが押された場合の処理
            if (Player.keyStatus.ccw || Player.keyStatus.cw) {
                //
                const x = Player.playerPuyoStatus.x;
                //
                // const y = Player.playerPuyoStatus.y + (Player.groundedFrame === 0 ? 1 : 0);
                const y = Player.playerPuyoStatus.y + (!Player.groundedFlag ? 1 : 0);
                const rotation = Player.playerPuyoStatus.rotation;
                // let canRotate = true;
                canRotate = true;

                let cx = 0;
                let cy = 0;
                let rotateDirection = 0;

                if (Player.keyStatus.ccw) {
                    rotateDirection = 1;

                    if (rotation === 0) {
                        //
                    } else if (rotation === 90) {
                        //
                        //
                        if (Stage.getPuyoInfo(x-1, y)) {
                            //
                            cx = 1;
                            //
                            if (Stage.getPuyoInfo(x+1, y)) {
                                canRotate  = false;
                            }
                        }
                    } else if (rotation === 180) {
                        //
                        //
                        if (Stage.getPuyoInfo(x, y+1)) {
                            //
                            cy = -1;
                        }
                        // // 斜め下のぷよは無視する
                        // if (Stage.getPuyoInfo(x-1, y+1)) {
                        //     //
                        //     cy = -1;
                        // }
                    } else if (rotation === 270) {
                        //
                        //
                        if (Stage.getPuyoInfo(x+1, y)) {
                            //
                            cx = -1;
                            //
                            if (Stage.getPuyoInfo(x-1, y)) {
                                //
                                canRotate = false;
                            }
                        }
                    }
                } else {
                    rotateDirection = -1;

                    if (rotation === 180) {
                        //
                    } else if (rotation === 90) {
                        //
                        //
                        if (Stage.getPuyoInfo(x+1, y)) {
                            //
                            cx = -1;
                            //
                            if (Stage.getPuyoInfo(x-1, y)) {
                                canRotate  = false;
                            }
                        }
                    } else if (rotation === 0) {
                        //
                        //
                        if (Stage.getPuyoInfo(x, y+1)) {
                            //
                            cy = -1;
                        }
                        // // 斜め下のぷよは無視する
                        // if (Stage.getPuyoInfo(x+1, y+1)) {
                        //     //
                        //     cy = -1;
                        // }
                    } else if (rotation === 270) {
                        //
                        //
                        if (Stage.getPuyoInfo(x-1, y)) {
                            //
                            cx = 1;
                            //
                            if (Stage.getPuyoInfo(x+1, y)) {
                                //
                                canRotate = false;
                            }
                        }
                    }
                }

                if (canRotate) {
                    //
                    if (cy === -1) {
                        // if (Player.groundedFrame > 0) {
                        if (Player.groundedFlag) {
                            //
                            Player.playerPuyoStatus.y -= 1;
                            // Player.groundedFrame = 0;
                            Player.groundedFlag = false;
                        }
                        Player.playerPuyoStatus.top = Player.playerPuyoStatus.y * Config.puyoImageHeight;
                        
                        // 昇竜ぷよ対応のため１段強引き上げたいが失敗
                        // （接地判定されず無限回しになってしまう）
                        // Player.playerPuyoStatus.y -= 1;
                        // Player.playerPuyoStatus.top = (Player.playerPuyoStatus.y + 0.6) * Config.puyoImageHeight;
                        // Player.groundedFlag = true;
                    }
                    //
                    Player.rotateStartFrame = frame;
                    Player.rotateBeforeLeft = x*Config.puyoImageWidth;
                    Player.rotateAfterLeft = (x + cx)*Config.puyoImageWidth;
                    Player.rotateFromRotation = Player.playerPuyoStatus.rotation;
                    //
                    Player.playerPuyoStatus.x += cx;

                    Player.nextRotation = (Player.playerPuyoStatus.rotation + rotateDirection * 90 + 360) % 360;
                    
                    const dCombi = [[1, 0], [0, -1], [-1, 0], [0, 1]][Player.nextRotation / 90];
                    Player.playerPuyoStatus.dx = dCombi[0];
                    Player.playerPuyoStatus.dy = dCombi[1];

                    controllingState.rotating = rotateDirection;
                }

                // ダブルクリックでクイックターンを実現
                // 回転不可だったときに「クリック1回」のフラグを立てる
                if (!canRotate) {
                    Player.keyStatus.doubleClick = 1;
                    Player.clickStartFrame = frame;
                    // 回転ボタン押しっぱなしでクイックターンになるのを防止
                    Player.keyStatus.ccw = false;
                    Player.keyStatus.cw = false;
                }
            }
        }
    }

    // クイックターンルーチン
    static detectQuickTurn(frame) {
        // 回転ボタンの連打を検出
        if (Player.keyStatus.doubleClick === 1) {
            // 1クリック目からの経過時間が許容値以内なら、連打と認定
            const clickInterval = frame - Player.clickStartFrame;
            if (clickInterval < Config.clickIntervalMargin) {
                if (Player.keyStatus.ccw) {
                    Player.keyStatus.doubleClick = 2;
                    quickTurnDirection = 1;
                } else if (Player.keyStatus.cw) {
                    Player.keyStatus.doubleClick = 2;
                    quickTurnDirection = -1;
                }
            } else {
                Player.keyStatus.doubleClick = 0;
            }
        }

        // クイックターンボタンが押された場合の処理：ターン判定に進むための設定
        if (Player.keyStatus.quick) {
            Player.keyStatus.doubleClick = 2;
            quickTurnDirection = 1;
        }

        if (Player.keyStatus.doubleClick === 2) {
            const {x, y, dy} = Player.playerPuyoStatus;

            // クイックターン可能か確認
            if ((Stage.getPuyoInfo(x-1, y) && Stage.getPuyoInfo(x+1, y)) || (Stage.getPuyoInfo(x-1, y+dy) && Stage.getPuyoInfo(x+1, y+dy))) {
                const y = Player.playerPuyoStatus.y + (!Player.groundedFlag ? 1 : 0);
                // 子ぷよが上の場合、通常の回転と同様に下にぷよがあれば１段引き上げる
                if (dy === -1) {
                    if (Stage.getPuyoInfo(x, y+1)) {
                        if (Player.groundedFlag) {
                            Player.playerPuyoStatus.y -= 1;
                            Player.groundedFlag = false;
                        }
                        Player.playerPuyoStatus.top = Player.playerPuyoStatus.y * Config.puyoImageHeight;
                    }
                } else {
                    // 子ぷよが下の場合、軸ぷよとy位置を入れ替える
                    Player.playerPuyoStatus.y += 1;
                }
                Player.playerPuyoStatus.dy *= -1;

                Player.quickStartFrame = frame;
                Player.rotateBeforeLeft = x*Config.puyoImageWidth;
                Player.rotateAfterLeft = Player.rotateBeforeLeft;
                Player.dummyQtTop = Player.playerPuyoStatus.top;
                Player.rotateFromRotation = Player.playerPuyoStatus.rotation;

                return true;
            }
        }
        return false;
    }


    // 横移動 and/or 回転の処理
    static playerPuyoControlling(frame) {
        // // まず落下
        // Player.dropPlayerPuyo(frame, Player.keyStatus.down);

        // 横移動
        if (controllingState.moving) {
            if (Player.movePlayerPuyo(frame)) {
                //
                controllingState.moving = false;
                // gameState = "playing";
            }
        }
        
        // 回転
        if (controllingState.rotating) {
            if (Player.rotatePlayerPuyo(frame, controllingState.rotating)) {
                //
                controllingState.rotating = 0;
                // gameState = "playing";
            }
        }

        Player.setPlayerPuyoPosition(frame);
    }

    //
    static update(frame) {
        //
        if (Player.dropPlayerPuyo(frame, Player.keyStatus.down)) {
            //
            return "fix";
        }
        //
        Player.setPlayerPuyoPosition(frame);

        // 横移動中でない場合、横移動可能か判定
        if (!controllingState.moving) {
            Player.detectMove();
        }

        // 回転中でない場合、回転可能か判定
        if (!controllingState.rotating) {
            Player.detectRotate();
        }
        
        // 判定結果に応じて、状態を決定
        if (controllingState.moving || controllingState.rotating) {
            return "controlling";
        }

        // クイックターン可能か判定
        if (Player.detectQuickTurn(frame)) {
            return "quickTurn"
        }

        return "playing";
    }

    // 横移動のアニメーション
    static movePlayerPuyo(frame) {
        //
        // Player.dropPlayerPuyo(Player.keyStatus.down);

        //
        let ratio = (frame - Player.moveStartFrame) / Config.playerMoveFrames;
        if (ratio > 1) {
            //
            ratio = 1;
        }

        // 横移動のフレーム数の前半で移動完了し、後半は待機とする
        let ratio2 = ratio * 2.5;
        if (ratio2 > 1) {
            //
            ratio2 = 1;
        }
        Player.playerPuyoStatus.left = (Player.moveDestination - Player.moveSource) * ratio2 + Player.moveSource;

        //
        // Player.setPlayerPuyoPosition(frame);

        if (ratio === 1) {
            //
            return true;
        }
        return false;
    }

    // 回転のアニメーション
    static rotatePlayerPuyo(frame, rotateDirection) {
        //
        // Player.dropPlayerPuyo(Player.keyStatus.down);

        //
        let ratio = (frame - Player.rotateStartFrame) / Config.playerRotateFrames;
        if (ratio > 1) {
            //
            ratio = 1;
        }
        Player.playerPuyoStatus.rotation = (Player.rotateFromRotation + rotateDirection * ratio * 90 +360) % 360;
        
        // // x座標(left)は、壁際での回転の場合はここで計算するが、回転&横移動の場合はmoveで計算済
        if (Player.rotateAfterLeft != Player.rotateBeforeLeft) {
            Player.playerPuyoStatus.left = (Player.rotateAfterLeft - Player.rotateBeforeLeft) * ratio + Player.rotateBeforeLeft;
        }

        //
        // Player.setPlayerPuyoPosition(frame);

        if (ratio === 1) {
            // 回転ボタン押しっぱなしで回転し続けるのを防止
            Player.keyStatus.ccw = false;
            Player.keyStatus.cw = false;
            //
            return true;
        }
        return false;
    }

    // クイックターンのアニメーション
    static quickTurnPuyo(frame, rotateDirection) {

        // const rotateDirection = 1;

        let ratio = (frame - Player.quickStartFrame) / Config.quickTurnFrames;
        if (ratio > 1) {
            //
            ratio = 1;
        }
        
        if (Player.playerPuyoStatus.dy === 1) {
            // 子ぷよが上の場合：軸ぷよを中心に通常の回転
            // 通常の自由落下
            Player.dropPlayerPuyo(frame, Player.keyStatus.down);
            Player.playerPuyoStatus.rotation = (Player.rotateFromRotation + rotateDirection * ratio * 180 +360) % 360;
        } else {
            // 子ぷよが下の場合：軸ぷよと入れ替え
            // クイックターン用の自由落下
            Player.dropPlayerPuyoQT(frame, Player.keyStatus.down);
            // 軸ぷよの座標回転
            // const playerPuyoCenter = Player.dummyQtTop + Player.playerPuyoStatus.dy * Config.puyoImageHeight / 2;
            const playerPuyoCenter = Player.dummyQtTop + Config.puyoImageHeight / 2;
            Player.playerPuyoStatus.top = playerPuyoCenter - Config.puyoImageHeight /2 * Math.sin((Player.rotateFromRotation + 180 + ratio * 180) * Math.PI / 180);
            Player.playerPuyoStatus.left = Player.rotateBeforeLeft + Config.puyoImageHeight /2 * Math.cos((Player.rotateFromRotation + 180 + rotateDirection * ratio * 180) * Math.PI / 180);

            // 子ぷよの座標回転
            Player.playerPuyoStatus.rotation = (Player.rotateFromRotation + rotateDirection * ratio * 180) % 360;
        }

        Player.setPlayerPuyoPosition(frame);

        if (ratio === 1) {
            // クイックターンボタン押しっぱなしで回転し続けるのを防止
            Player.keyStatus.quick = false;
            // もしくは、回転ボタン連打フラグをリセット
            Player.keyStatus.doubleClick = 0;

            return true;
        }
        return false;
    }

    //
    static fixPlayerPuyo() {
        const {x, y, dx, dy} = Player.playerPuyoStatus;
        if (y >= 0) {
            //
            Stage.createPuyo(x, y, Player.centerPuyoColor);
        }
        if (y + dy >= 0) {
            //
            Stage.createPuyo(x+dx, y+dy, Player.rotatingPuyoColor);
        }

        // 自ぷよ落下位置予告を消去
        Player.centerPositionElement.remove();
        Player.centerPositionElement = null;
        Player.rotatingPositionElement.remove();
        Player.rotatingPositionElement = null;

        //
        Player.centerPuyoElement.remove();
        Player.centerPuyoElement = null;
        Player.centerEdgeElement.remove();
        Player.centerEdgeElement = null;
        Player.rotatingPuyoElement.remove();
        Player.rotatingPuyoElement = null;

        // // 自ぷよが接地したら震える処理
        // Stage.fallingPuyoInfoList = [];
        // Stage.shakeStartFrame = currentFrame;

        // if (Stage.getPuyoInfo(x, y + 1)) {    // 軸ぷよが接地していたら震わせるリストに追加
        //     Stage.fallingPuyoInfoList.push(Stage.getPuyoInfo(x, y));
        // }
        // if (Stage.getPuyoInfo(x + dx, y + dy + 1)) {    // 子ぷよが接地していたら震わせるリストに追加
        //     Stage.fallingPuyoInfoList.push(Stage.getPuyoInfo(x + dx, y + dy));
        // }
    }
}
