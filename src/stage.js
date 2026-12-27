class Stage {
    static mainStageElement = null;
    static stageElement = null;
    static puyoBoard = null;
    static puyoCount = 0;
    static fallingPuyoInfoList = [];
    static eraseStartFrame = 0;
    static shakeStartFrame = 0;
    static comboImageStartFrame = [];
    static erasingInfoList = [];
    static flushingPuyoList = [];
    static comboImage = [];
    static zenkeshiImage = null;
    static next1stElement = null;
    static next2ndElement = null;
    static yokokuElements = null;
    static nextPuyoColors = [];
    static nextPuyoElements = [];
    static next2ndPuyoColors = [];
    static next2ndPuyoElements = [];

    static initialize() {
        // 13段目を画面外に隠す
        Stage.mainStageElement = document.getElementById("mainStage");
        Stage.mainStageElement.style.top = -Config.puyoImageHeight + 'px'

        //
        Stage.stageElement = document.getElementById("stage");
        Stage.stageElement.style.width = Config.puyoImageWidth * Config.stageCols + 'px';
        Stage.stageElement.style.height = Config.puyoImageHeight * Config.stageRows + 'px';
        Stage.stageElement.style.backgroundColor = Config.stageBackgroundColor;
    
        // 3列目最上段のバツ印の指定
        const batsuElement = document.getElementById("batsu");
        batsuElement.style.width = Config.puyoImageWidth + 'px';
        batsuElement.style.height = Config.puyoImageHeight + 'px';
        batsuElement.style.left = Config.puyoImageWidth * 2 + 'px';
        batsuElement.style.top = Config.puyoImageHeight + 'px';
 
        //
        const nextContainerElement = document.getElementById("next");
        nextContainerElement.style.width = Config.puyoImageWidth * 2.6 + "px";
        nextContainerElement.style.height = Config.puyoImageHeight * 2.2 + "px";
        nextContainerElement.style.backgroundColor = Config.nextBackgroundColor;

        //
        const borderWidth = 2;
        // Stage.nextElement = document.createElement("div");
        // Stage.nextElement.style.position = "absolute";
        Stage.next1stElement = document.getElementById("next1st");
        Stage.next1stElement.style.left = Config.puyoImageWidth * 0.4 -borderWidth + "px";
        Stage.next1stElement.style.top = (Config.puyoImageHeight * 0.1) - borderWidth + "px";
        Stage.next1stElement.style.width = Config.puyoImageWidth * 1 +"px";
        Stage.next1stElement.style.height = Config.puyoImageWidth * 2 +"px";
        Stage.next1stElement.style.border = borderWidth + "px solid #ff8";
        Stage.next1stElement.style.borderRadius = Config.puyoImageWidth * 0.2 +"px";
        Stage.next1stElement.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
        // nextContainerElement.appendChild(Stage.next1stElement);
        
        // 2nd nextぷよ領域
        // Stage.next2ndElement = document.createElement("div");
        // Stage.next2ndElement.style.position = "absolute";
        Stage.next2ndElement = document.getElementById("next2nd");
        Stage.next2ndElement.style.left = Config.puyoImageWidth * 1.4 + "px";
        Stage.next2ndElement.style.top = (Config.puyoImageHeight * 0.5) - borderWidth + "px";
        Stage.next2ndElement.style.width = Config.puyoImageWidth * 0.8 +"px";
        Stage.next2ndElement.style.height = Config.puyoImageWidth * 1.6 +"px";
        Stage.next2ndElement.style.border = borderWidth + "px solid #ff8";
        Stage.next2ndElement.style.borderRadius = Config.puyoImageWidth * 0.2 +"px";
        Stage.next2ndElement.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
        // nextContainerElement.appendChild(Stage.next2ndElement);

        // 予告ぷよ表示領域
        Stage.yokokuContainerElement = document.getElementById("yokoku");
        Stage.yokokuContainerElement.style.width = Config.puyoImageWidth * (Config.stageCols + 0.6) + "px";
        Stage.yokokuContainerElement.style.height = Config.puyoImageHeight * 1.2 + "px";
        Stage.yokokuContainerElement.style.backgroundColor = Config.yokokuBackgroundColor;

        //
        Stage.zenkeshiImage = document.getElementById("zenkeshi");
        Stage.zenkeshiImage.width = Config.puyoImageWidth * Config.stageCols;
        Stage.zenkeshiImage.style.position = "absolute";
        Stage.zenkeshiImage.style.opacity = "0";
        Stage.stageElement.appendChild(Stage.zenkeshiImage);

        //
        Stage.puyoCount = 0;
        Stage.puyoBoard = [];
        for (let y=0; y<Config.stageRows; y++) {
            Stage.puyoBoard[y] = [];
            for (let x=0; x<Config.stageCols; x++) {
                Stage.puyoBoard[y][x] = null;
            }
        }

        //
        for (let y=0; y<Config.stageRows; y++) {
            for (let x=0; x<Config.stageCols; x++) {
                let puyoColor = 0;
                if (Config.initialBoard && Config.initialBoard[y][x]) {
                    puyoColor = Config.initialBoard[y][x];
                }
                if (puyoColor >= 1 && puyoColor <= Config.puyoColorMax) {
                    Stage.createPuyo(x, y, puyoColor);
                }

                // 初期おじゃまぷよ(-2)を配置
                if (puyoColor === -2) {
                    Stage.createPuyo(x, y, puyoColor);
                }
            }
        }

        //
        Stage.nextPuyoColors = [];
        Stage.nextPuyoElements = [];
        Stage.next2ndPuyoColors = [];
        Stage.next2ndPuyoElements = [];
        Stage.yokokuElements = [];
        Stage.getNext2ndPuyoColors();
        Stage.getNextPuyoColors();
    }

    //
    static getNextPuyoColors() {
        //
        const ret = Stage.nextPuyoColors;
        Stage.nextPuyoColors = Stage.getNext2ndPuyoColors();
 
        //
        if (ret.length) {
            //
            //
            for (const element of Stage.nextPuyoElements) {
                element.remove();
            }
            //
        } else {
            const nextCenterPuyoColor = Math.trunc(Math.random() * colorLevel) + 1;
            const nextRotatingPuyoColor = Math.trunc(Math.random() * colorLevel) + 1;
            Stage.nextPuyoColors = [nextCenterPuyoColor, nextRotatingPuyoColor];
        };

        const nextCenterPuyoElement = GameImage.getPuyoImage(Stage.nextPuyoColors[0]);
        const nextRotatingPuyoElement = GameImage.getPuyoImage(Stage.nextPuyoColors[1]);
        nextCenterPuyoElement.style.top = Config.puyoImageHeight + "px";
        Stage.next1stElement.append(nextCenterPuyoElement, nextRotatingPuyoElement);
        Stage.nextPuyoElements = [nextCenterPuyoElement, nextRotatingPuyoElement];

        return ret;
    }

    static getNext2ndPuyoColors() {
        const ret2nd = Stage.next2ndPuyoColors;

        const next2ndCenterPuyoColor = Math.trunc(Math.random() * colorLevel) + 1;
        const next2ndRotatingPuyoColor = Math.trunc(Math.random() * colorLevel) + 1;
        Stage.next2ndPuyoColors = [next2ndCenterPuyoColor, next2ndRotatingPuyoColor];

        if (ret2nd) {
            for (const element of Stage.next2ndPuyoElements) {
                element.remove();
            }

            const next2ndCenterPuyoElement = GameImage.getPuyoImage(next2ndCenterPuyoColor);
            const next2ndRotatingPuyoElement = GameImage.getPuyoImage(next2ndRotatingPuyoColor);
            next2ndCenterPuyoElement.width = Config.puyoImageWidth * 0.8;
            next2ndCenterPuyoElement.height = Config.puyoImageHeight * 0.8;
            next2ndRotatingPuyoElement.width = Config.puyoImageWidth * 0.8;
            next2ndRotatingPuyoElement.height = Config.puyoImageHeight * 0.8;

            next2ndCenterPuyoElement.style.top = Config.puyoImageHeight * 0.8 + "px";
            Stage.next2ndElement.append(next2ndCenterPuyoElement, next2ndRotatingPuyoElement);
            Stage.next2ndPuyoElements = [next2ndCenterPuyoElement, next2ndRotatingPuyoElement];
        }
        return ret2nd;
    }

    //
    static createPuyo(x, y, puyoColor) {
        //
        const puyoImage = GameImage.getPuyoImage(puyoColor);
        puyoImage.style.left = x * Config.puyoImageWidth + "px";
        puyoImage.style.top = y * Config.puyoImageHeight + "px";
        Stage.stageElement.appendChild(puyoImage);

        //
        Stage.puyoBoard[y][x] = {
            puyoColor: puyoColor,
            element: puyoImage
        }
        //
        Stage.puyoCount++;
    }

    //
    static setPuyoInfo(x, y, info) {
        Stage.puyoBoard[y][x] = info;
    }

    //
    static getPuyoInfo(x, y) {
        //
        if (x<0 || x>= Config.stageCols || y >= Config.stageRows) {
            return {
                puyoColor: -1
            };
        }
        //
        if (y<0) {
            return null;
        }
        //
        return Stage.puyoBoard[y][x];
    }

    //
    static removePuyoInfo(x, y) {
        Stage.puyoBoard[y][x] = null;
    }

    //
    static checkFallingPuyo() {
        Stage.fallingPuyoInfoList = [];

        //
        for (let y = Config.stageRows -2; y>=0; y--) {
            for (let x = 0; x < Config.stageCols; x++) {
                const currentPuyoInfo = Stage.getPuyoInfo(x, y);
                if (!currentPuyoInfo) {
                    //
                    continue;
                }
                const belowPuyoInfo = Stage.getPuyoInfo(x, y+1);
                if (!belowPuyoInfo) {
                    //

                    //
                    Stage.removePuyoInfo(x,y);

                    //
                    let destination = y;
                    while (!Stage.getPuyoInfo(x, destination+1)) {
                        destination++;
                    }
                    //
                    Stage.setPuyoInfo(x, destination, currentPuyoInfo);
                    //
                    Stage.fallingPuyoInfoList.push({
                        element: currentPuyoInfo.element,
                        x: x,
                        position: y*Config.puyoImageHeight,
                        destination: destination*Config.puyoImageHeight,
                        falling: true
                    });
                }
            }
        }
            return (Stage.fallingPuyoInfoList.length > 0);
    }

    //
    static fallPuyo(currentFrame) {
        let isFalling = false;
        for (const fallingPuyoInfo of Stage.fallingPuyoInfoList) {
            if (!fallingPuyoInfo.falling) {
                //
                continue;
            }
            //
            let position = fallingPuyoInfo.position;
            position += Config.fallingSpeed;

            if (position >= fallingPuyoInfo.destination) {
                //
                position = fallingPuyoInfo.destination;
                fallingPuyoInfo.falling = false;
            } else {
                //
                isFalling = true;
            }
            //
            fallingPuyoInfo.position = position;
            //
            fallingPuyoInfo.element.style.top = position + "px";
        }

        // 自ぷよがちぎれて落下中も、消えるぷよの点滅を続ける
        for  (const flushPuyo of Player.flushPuyoList) {
            flushPuyo.puyoInfo.element.style.opacity
            = (Config.flushingAmplitude + Math.sin(2 * Math.PI * currentFrame / Config.flushPeriod)) / (Config.flushingAmplitude + 1);
        }

        // 全ぷよの落下が完了したときのフレーム数を記録し、震えるぷよリストを作成
        let shakingPuyoInfoList = [];
        if (!isFalling) {
            Stage.shakeStartFrame = currentFrame;
            // 消えるぷよの点滅を終了
            for  (const flushPuyo of Player.flushPuyoList) {
                flushPuyo.puyoInfo.element.style.opacity = 1;
            }
            
            for (const fallingPuyoInfo of Stage.fallingPuyoInfoList) {
                const shakingPuyoInfo = {
                    element: fallingPuyoInfo.element,
                    x: fallingPuyoInfo.x,
                    y: fallingPuyoInfo.destination / Config.puyoImageHeight,
                }
                shakingPuyoInfoList.push(shakingPuyoInfo);
            }
        }
        return {
            isFalling: isFalling,
            shakingPuyoInfoList: shakingPuyoInfoList
        }
    }

    // 落下したぷよが震える処理
    static shakePuyo(currentFrame, shakingPuyoInfoList) {
        const elapsedFrame = currentFrame - Stage.shakeStartFrame;
        const sideScale = Config.sahkeSideMargin * (1-elapsedFrame/(4 * Config.shakePeriod)) * Math.sin(2 * Math.PI * elapsedFrame / Config.shakePeriod)

        for (const shakingPuyoInfo of shakingPuyoInfoList) {
            shakingPuyoInfo.element.style.left = Config.puyoImageWidth * (shakingPuyoInfo.x - sideScale) + "px";
            shakingPuyoInfo.element.style.width = Config.puyoImageWidth * (1 + sideScale * 2) + "px";
            shakingPuyoInfo.element.style.top = Config.puyoImageHeight * (shakingPuyoInfo.y + sideScale) + "px";
            shakingPuyoInfo.element.style.height = Config.puyoImageHeight * (1 - sideScale) + "px";
        }

        // 2周期までは震えるのを継続
        if (elapsedFrame >= Config.shakePeriod * 2) {
            return false;
        }
        return true;
    }

    //
    static checkPuyoErase(startFrame) {
        Stage.eraseStartFrame = startFrame;
        Stage.erasingInfoList = [];

        //
        const erasedPuyoColorBin = {};

        //
        // const checkConnectedPuyo = (x, y, connectedInfoList = []) => {
        //     //
        //     const originalPuyoInfo = Stage.getPuyoInfo(x, y);
        //     if (!originalPuyoInfo) {
        //         //
        //         return connectedInfoList;
        //     }
        //     //
        //     connectedInfoList.push({
        //         x: x,
        //         y: y,
        //         puyoInfo: originalPuyoInfo
        //     });
        //     Stage.removePuyoInfo(x, y);

        //     //
        //     const directionList = [[0,1], [1,0], [0,-1], [-1,0]];
        //     for (const direction of directionList) {
        //         const dx = x + direction[0];
        //         const dy = y + direction[1];
        //         const puyoInfo = Stage.getPuyoInfo(dx, dy);
        //         if (!puyoInfo || puyoInfo.puyoColor !== originalPuyoInfo.puyoColor) {
        //             //
        //             continue;
        //         }
        //         //
        //         checkConnectedPuyo(dx, dy, connectedInfoList);
        //     }
        //     return connectedInfoList;
        // };

        const remainingInfoList = [];
        //
        for (let y = 0; y < Config.stageRows; y++) {
            for (let x = 0; x < Config.stageCols; x++) {
                const puyoInfo = Stage.getPuyoInfo(x, y);
                // const connectedInfoList = checkConnectedPuyo(x, y);

                const connectedInfoList = Stage.checkConnectedPuyo(x, y, []);
                
                if (connectedInfoList.length < Config.erasePuyoCount) {
                    //
                    if (connectedInfoList.length) {
                        //
                        remainingInfoList.push(...connectedInfoList);
                    }
                } else {
                    if (connectedInfoList.length) {
                        //
                        Stage.erasingInfoList.push(...connectedInfoList);
                        erasedPuyoColorBin[puyoInfo.puyoColor] = true;
                    }
                }
            }
        }

        // 得点計算のために、おじゃまぷよを含まない連鎖情報を記録
        const erasingPiece = Stage.erasingInfoList.length;
        const erasingColor = Object.keys(erasedPuyoColorBin).length;

        // 消えるおじゃまぷよを検索し、消えるリストに追加する
        let erasingOjamaList = [];
        for (const erasingInfo of Stage.erasingInfoList) {
            const x = erasingInfo.x;
            const y = erasingInfo.y;
            const directionList = [[0,1], [1,0], [0,-1], [-1,0]];
            for (const direction of directionList) {
                const dx = x + direction[0];
                const dy = y + direction[1];
                const ojamaInfo = Stage.getPuyoInfo(dx, dy);
                if (ojamaInfo) {
                    if (ojamaInfo.puyoColor === -2) {
                        const puyoInfo = {
                            puyoColor: -2,
                            element: ojamaInfo.element
                        }

                        erasingOjamaList.push({puyoInfo});
                        Stage.removePuyoInfo(dx, dy);
                    }
                }
            }
        }
        Stage.erasingInfoList.push(...erasingOjamaList);

        //
        Stage.puyoCount -= Stage.erasingInfoList.length;

        //
        for (const info of remainingInfoList) {
            Stage.setPuyoInfo(info.x, info.y, info.puyoInfo);
        }

        // 得点計算のために、おじゃまぷよを含まない連鎖情報を返す
        if (Stage.erasingInfoList.length) {
            //
            return {
                // piece: Stage.erasingInfoList.length,
                // color: Object.keys(erasedPuyoColorBin).length
                piece: erasingPiece,
                color: erasingColor
            };
        }

        return null;
    }

    static checkConnectedPuyo(x, y, connectedInfoList) {
        //
        const originalPuyoInfo = Stage.getPuyoInfo(x, y);
        if (!originalPuyoInfo || (originalPuyoInfo.puyoColor === -2)) {
            //
            return connectedInfoList;
        }
        //
        connectedInfoList.push({
            x: x,
            y: y,
            puyoInfo: originalPuyoInfo
        });
        Stage.removePuyoInfo(x, y);

        //
        const directionList = [[0,1], [1,0], [0,-1], [-1,0]];
        for (const direction of directionList) {
            const dx = x + direction[0];
            const dy = y + direction[1];
            const puyoInfo = Stage.getPuyoInfo(dx, dy);
            if (!puyoInfo || puyoInfo.puyoColor !== originalPuyoInfo.puyoColor) {
                //
                continue;
            }
            //
            Stage.checkConnectedPuyo(dx, dy, connectedInfoList);
        }
        return connectedInfoList;
    }

    //
    static erasePuyo(currentFrame) {
        const elapsedFrame = currentFrame - Stage.eraseStartFrame;
        const ratio = elapsedFrame / Config.eraseAnimationFrames;

        // 消える予告で点滅していたのを通常表示に戻す
        for (const info of Stage.erasingInfoList) {
            info.puyoInfo.element.style.opacity = 1;
        }

        if (ratio >= 1) {
            //
            for (const info of Stage.erasingInfoList) {
                var element = info.puyoInfo.element;
                Stage.stageElement.removeChild(element);
            }
            return false;
        } else if (ratio >= 0.75) {
            for (const info of Stage.erasingInfoList) {
                var element = info.puyoInfo.element;
                element.style.display = "block";
            }
            return true;
        } else if (ratio >= 0.50) {
            for (const info of Stage.erasingInfoList) {
                var element = info.puyoInfo.element;
                element.style.display = "none";
            }
            return true;
        } else if (ratio >= 0.25) {
            for (const info of Stage.erasingInfoList) {
                var element = info.puyoInfo.element;
                element.style.display = "block";
            }
            return true;
        } else {
            for (const info of Stage.erasingInfoList) {
                var element = info.puyoInfo.element;
                element.style.display = "none";
            }
            return true;
        }
    }

    //
    static showZenkeshi() {
        Stage.zenkeshiImage.style.transition = "none";
        Stage.zenkeshiImage.style.opacity = "1";
        Stage.zenkeshiImage.style.top = Config.puyoImageHeight * Config.stageRows + "px";
        Stage.zenkeshiImage.offsetHeight;

        Stage.zenkeshiImage.style.transition = "top " + Config.zenkeshiDuration + "ms linear";
        Stage.zenkeshiImage.style.top = Config.puyoImageHeight * Config.stageRows /3 + "px";
    }

    //
    static hideZenkeshi() {
        Stage.zenkeshiImage.style.transition = "opacity " + Config.zenkeshiDuration + "ms linear";
        Stage.zenkeshiImage.style.opacity = "0";
    }

    // 連鎖数画像の表示位置を決める（消えるぷよの重心を計算）
    static prepareComboImage(currentFrame) {
        Stage.comboImageStartFrame[comboCount] = currentFrame;
        let x = 0;
        let y = 0;
        let imageCenterX = 0;
        let imageCenterY = 0;

        for (const info of Stage.erasingInfoList) {
            x += info.x;
            y += info.y;
        }
        x /= Stage.erasingInfoList.length;
        y /= Stage.erasingInfoList.length;

        imageCenterX = (x + 0.5) * Config.puyoImageWidth;
        imageCenterY = (y + 0.5) * Config.puyoImageHeight;
        
        Stage.comboImage[comboCount] = GameImage.getComboImage(comboCount);
        Stage.stageElement.appendChild(Stage.comboImage[comboCount]);

        // 画像がステージ外にはみ出さないよう調整
        const comboImageWidth = Stage.comboImage[comboCount].width;
        const comboImageHeight = Stage.comboImage[comboCount].height;

        if ((imageCenterX - comboImageWidth / 2) < 0) {
            imageCenterX = comboImageWidth / 2
        }
        if ((imageCenterX + comboImageWidth / 2) > Config.stageCols * Config.puyoImageWidth) {
            imageCenterX = Config.stageCols * Config.puyoImageWidth - comboImageWidth / 2
        }
        if ((imageCenterY - comboImageHeight / 2) < 0) {
            imageCenterY = comboImageHeight / 2
        }
        if ((imageCenterY + comboImageHeight / 2) > Config.stageRows * Config.puyoImageHeight) {
            imageCenterY = Config.stageRows * Config.puyoImageHeight - comboImageHeight / 2
        }

        // 初期位置に小さく表示（隠して）
        Stage.comboImage[comboCount].style.display = 'none';
        Stage.comboImage[comboCount].style.left = imageCenterX + 'px';
        Stage.comboImage[comboCount].style.top = imageCenterY + 'px';
        Stage.comboImage[comboCount].style.zIndex = 200 + comboCount;
    }

    static displayComboImage(comboNumber, currentFrame) {
        const elapsedFrame = currentFrame - Stage.comboImageStartFrame[comboNumber];
        const expandStartFrame = Config.comboImageWaitFrames;
        const keepStartFrame = expandStartFrame + Config.comboImageExpandFrames;
        const FadeOutStartFrame = keepStartFrame + Config.comboImageKeepFrames;

        if (elapsedFrame === expandStartFrame) {
            Stage.comboImage[comboNumber].style.display = 'block';
            Stage.comboImage[comboNumber].style.height = Config.puyoImageHeight * Config.comboImageMin;
        }
        
        if ((expandStartFrame <= elapsedFrame) && (elapsedFrame < keepStartFrame)) {
            const ratio = (elapsedFrame - expandStartFrame) / Config.comboImageExpandFrames;
            const comboImageScale = Config.comboImageMin + (Config.comboImageMax - Config.comboImageMin) * ratio;
            Stage.comboImage[comboNumber].style.height = Config.puyoImageHeight * comboImageScale + 'px';
        } else if (FadeOutStartFrame <= elapsedFrame) {
            const ratio = (elapsedFrame - FadeOutStartFrame) / Config.comboImageOutFrames;
            if (ratio < 1) {
                Stage.comboImage[comboNumber].style.opacity = 1 - ratio;
            } else {
                Stage.stageElement.removeChild(Stage.comboImage[comboNumber]);
                return false;
            }           
        }
        return true;
    }

    // 予告ぷよを表示
    static createYokoku(ojamaCount) {
        // 表示中の予告ぷよを消す
        for (const element of Stage.yokokuElements) {
            element.remove();
        }
        Stage.yokokuElements =[];

        // 表示する予告ぷよを特定
        let ojamaRemain = ojamaCount;   // まだ予告ぷよにカウントされていないおじゃまぷよ数
        let yokokuLeft = Config.puyoImageWidth * 0.3;   // 予告ぷよの表示位置

        for (let yokoku = 0; yokoku < Config.yokokuTable.length; yokoku++) {
            // 予告ぷよの表示数を計算
            const yokokuCount = Math.trunc(ojamaRemain / Config.yokokuTable[yokoku]);

            // 予告ぷよの画像リスト作成
            for (let i = 0; i < yokokuCount; i++) {
                const yokokuImage = GameImage.getYokokuImage(yokoku);
                yokokuImage.style.top = Config.puyoImageHeight * 0.1 + 'px';
                yokokuImage.style.left = yokokuLeft + 'px';
                Stage.yokokuElements.push(yokokuImage);

                yokokuLeft += yokokuImage.width;
            }

            // 予告ぷよ表示
            for (const element of Stage.yokokuElements) {
                Stage.yokokuContainerElement.appendChild(element);
            }

            // 残りのおじゃまぷよ数計算
            ojamaRemain %= Config.yokokuTable[yokoku];
        }
    }

    // 自ぷよが今の位置で落下した場合に消えるぷよを検索
    static checkflushingPuyo(centerX, centerY, rotatingX, rotatingY) {
        Stage.flushingPuyoList = [];
        let flushFlag = false

        // 自ぷよをぷよぷよ盤の落下する位置に加える
        const centerPuyoInfo = {
            puyoColor: Player.centerPuyoColor
        }
        const rotatingPuyoInfo = {
            puyoColor: Player.rotatingPuyoColor
        }
        Stage.setPuyoInfo(centerX, centerY, centerPuyoInfo);
        Stage.setPuyoInfo(rotatingX, rotatingY, rotatingPuyoInfo);

        let connectedInfoListC = [];
        let connectedInfoListR = [];

        // 軸ぷよを起点につながり判定
        connectedInfoListC = Stage.checkConnectedPuyo(centerX, centerY, []);

        // 上の判定後に子ぷよが残っていたら、子ぷよを起点に検索
        if (Stage.getPuyoInfo(rotatingX, rotatingY)) {
            connectedInfoListR = Stage.checkConnectedPuyo(rotatingX, rotatingY, []);
        }

        // つながり判定したリストをぷよぷよ盤に戻す
        const connectedInfoListTotal =[...connectedInfoListC, ...connectedInfoListR];
        for (const info of connectedInfoListTotal) {
            Stage.setPuyoInfo(info.x, info.y, info.puyoInfo);
        }

        // ぷよぷよ盤から自ぷよを消去
        Stage.removePuyoInfo(centerX, centerY);
        Stage.removePuyoInfo(rotatingX, rotatingY);

        // 点滅させる消去リストを作成
        let listOfLists = [connectedInfoListC, connectedInfoListR];
        
        // それぞれのリストで4つ以上つながっていたら、子ぷよ以外を点滅ぷよリストに加える
        for (const currentList of listOfLists) {
            if (currentList.length >= Config.erasePuyoCount) {
                // 各リストの先頭の自ぷよを消去
                currentList.shift();
                // 子ぷよ以外を点滅ぷよリストに加える
                for (const currentPuyo of currentList) {
                    if (currentPuyo.x != rotatingX || currentPuyo.y != rotatingY) {
                        Stage.flushingPuyoList.push(currentPuyo);
                    }
                }
                flushFlag = true;
            }
        }
        return flushFlag;
    }
}
