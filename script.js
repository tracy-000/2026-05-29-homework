// ===== 平滑捲動功能 =====

// 當頁面載入完成後執行
document.addEventListener('DOMContentLoaded', function() {
    // 取得所有導覽列連結
    const navLinks = document.querySelectorAll('.nav-menu a');

    // 為每個連結添加點擊事件
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 阻止預設行為 (頁面跳躍)
            e.preventDefault();

            // 取得連結的 href 屬性，例如 "#hero"
            const targetId = this.getAttribute('href');
            // 根據 ID 找到對應的元素
            const targetSection = document.querySelector(targetId);

            // 如果找到目標元素，就平滑捲動到該位置
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',  // 平滑捲動
                    block: 'start'       // 對齊到頂部
                });
            }
        });
    });
});

// ===== 聯絡表單處理 =====

// 取得表單元素
const contactForm = document.getElementById('contactForm');

// Email 格式驗證函數
function isValidEmail(email) {
    // 使用正則表達式檢查 Email 格式
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// 為表單的提交事件添加監聽
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        // 阻止表單的預設提交行為
        e.preventDefault();

        // 取得表單輸入的值並去除前後空格
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // ===== 表單驗證 =====

        // 驗證 1：姓名必填
        if (!name) {
            alert('❌ 請填寫姓名');
            document.getElementById('name').focus();
            return;
        }

        // 驗證 2：Email 必填
        if (!email) {
            alert('❌ 請填寫 Email');
            document.getElementById('email').focus();
            return;
        }

        // 驗證 3：Email 格式正確
        if (!isValidEmail(email)) {
            alert('❌ Email 格式不正確\n請輸入正確的 Email 地址（例如：user@example.com）');
            document.getElementById('email').focus();
            return;
        }

        // 驗證 4：主旨必填
        if (!subject) {
            alert('❌ 請填寫主旨');
            document.getElementById('subject').focus();
            return;
        }

        // 驗證 5：訊息必填
        if (!message) {
            alert('❌ 請填寫訊息');
            document.getElementById('message').focus();
            return;
        }

        // 驗證 6：訊息至少 10 個字
        if (message.length < 10) {
            alert(`❌ 訊息至少需要 10 個字\n目前只有 ${message.length} 個字`);
            document.getElementById('message').focus();
            return;
        }

        // ===== 所有驗證通過 =====

        // 顯示成功訊息給用戶
        alert(`✅ 感謝您的訊息，${name}！\n\n我們會盡快回覆您的 Email: ${email}`);
        
        // 清空表單所有欄位
        contactForm.reset();
    });
}

// ===== 購買按鈕功能 =====

// 取得所有「查看詳情」和「立即購買」按鈕
const buyButtons = document.querySelectorAll('.btn-secondary, .btn-sale');

// 為每個購買按鈕添加點擊事件
buyButtons.forEach(button => {
    button.addEventListener('click', function() {
        // 顯示一個簡單的訊息
        alert('前往 Steam 購買遊戲！\n此為示範網站，實際購買請訪問 https://steampowered.com');
    });
});

// ===== 頁面載入動畫 (初學者選用) =====

// 當頁面完全載入後，為卡片添加淡入動畫
window.addEventListener('load', function() {
    // 取得所有遊戲卡片
    const gameCards = document.querySelectorAll('.game-card, .sale-card, .faq-item');

    // 為每張卡片添加淡入效果
    gameCards.forEach((card, index) => {
        // 設定每張卡片的初始透明度為 0 (不可見)
        card.style.opacity = '0';
        
        // 使用 setTimeout 延遲動畫，產生一個個出現的效果
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease-in';
            card.style.opacity = '1';
        }, index * 100);  // 每張卡片延遲 100ms
    });
});
