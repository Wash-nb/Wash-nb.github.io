window.onload=function(){
    var banner=document.getElementById('banner');
    var tallBanner=document.getElementById('tall-banner');
    var normalItems = [];
    var tallItems = [];
    
    // 加载横向图片到banner区域
    for(var i=1;i<=8;i++){
        var lbli=document.createElement('li');
        var lbimg=document.createElement('img');
        
        if(i==1){
            lbimg.src="../image/pics01.jpeg";
        }else if(i==3||i==5 ||i==8){
            lbimg.src="../image/pics0"+i+".png";
        }else{
            lbimg.src="../image/pics0"+i+".jpg";
        }
        
        // 添加图片加载错误处理
        lbimg.onerror = function() {
            this.src = "../image/images.jpg"; // 使用默认占位图片
            this.alt = "图片加载失败";
        };
        
        lbli.appendChild(lbimg);
        banner.appendChild(lbli);
        normalItems.push(lbli);
        
        // 添加点击事件，实现灯箱效果
        addLightboxEvent(lbli);
    }

    // 加载高图到tall-banner区域
    for(var i=6;i<=13;i++){
        var lbli=document.createElement('li');
        var lbimg=document.createElement('img');
        
        lbimg.src="../image/pics"+i+".jpg";
        if(i==9){
            lbimg.src="../image/pics"+i+".png";
        }
        // 添加图片加载错误处理
        lbimg.onerror = function() {
            this.src = "../image/images.jpg"; // 使用默认占位图片
            this.alt = "图片加载失败";
        };
        
        lbli.appendChild(lbimg);
        tallBanner.appendChild(lbli);
        tallItems.push(lbli);
        
        // 添加点击事件，实现灯箱效果
        addLightboxEvent(lbli);
    }

    // 逐个显示正常图片
    normalItems.forEach(function(item, index) {
        setTimeout(function() {
            item.style.animationDelay = '0s';
            item.classList.add('show');
        }, (index + 1) * 200);
    });
    
    // 逐个显示高图（稍后开始，避免同时动画）
    tallItems.forEach(function(item, index) {
        setTimeout(function() {
            item.style.animationDelay = '0s';
            item.classList.add('show');
        }, (normalItems.length + index + 1) * 200);
    });
    
    // 灯箱事件处理函数
    function addLightboxEvent(element) {
        element.onclick = function() {
            // 创建灯箱元素
            var lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            var imgSrc = this.querySelector('img').src;
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <img src="${imgSrc}" alt="相册图片">
                    <button class="lightbox-close">&times;</button>
                </div>
            `;
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';

            // 下一帧显示，触发淡入过渡
            requestAnimationFrame(function() {
                lightbox.classList.add('show');
            });

            var closed = false;
            function closeLightbox() {
                if (closed) return;
                closed = true;
                lightbox.classList.remove('show');
                document.removeEventListener('keydown', onKey);
                document.body.style.overflow = '';
                setTimeout(function() {
                    if (lightbox.parentNode) {
                        lightbox.parentNode.removeChild(lightbox);
                    }
                }, 300);
            }

            // 点击关闭（包括点击背景和关闭按钮）
            lightbox.onclick = function(e) {
                if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
                    closeLightbox();
                }
            };

            // 按ESC键关闭
            function onKey(e) {
                if (e.key === 'Escape') closeLightbox();
            }
            document.addEventListener('keydown', onKey);
        }
    }
    
    // 添加灯箱效果样式
    var style = document.createElement('style');
    style.innerHTML = `
        .lightbox {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        .lightbox-content {
            position: relative;
            max-width: 90vw;
            max-height: 90vh;
        }
        .lightbox img {
            max-width: 90vw;
            max-height: 90vh;
            object-fit: contain;
            border-radius: 8px;
        }
        .lightbox-close {
            position: absolute;
            top: -40px;
            right: 0;
            background: none;
            border: none;
            color: white;
            font-size: 32px;
            cursor: pointer;
            padding: 0;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .lightbox-close:hover {
            color: #ff6b6b;
        }
    `;
    document.head.appendChild(style);
    
    // 触发光箱淡入效果
    setTimeout(() => {
        const lightboxStyles = document.querySelector('style');
        if (lightboxStyles) {
            lightboxStyles.innerHTML += `
                .lightbox.show {
                    opacity: 1;
                }
            `;
        }
    }, 100);
}