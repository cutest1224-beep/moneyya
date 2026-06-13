// Tab Switching Logic
document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const tabId = item.getAttribute('data-tab');

            // Update Active Nav Item
            navItems.forEach(btn => btn.classList.remove('active'));
            item.classList.add('active');

            // Show Target Tab Content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `tab-${tabId}`) {
                    content.classList.add('active');
                }
            });
        });
    });

    // Initialize the prompt generator with default quiz settings
    loadPrompt('quiz');
});

// Scenario Accordion Toggle
function toggleScenario(cardElement) {
    // Check if it's already open
    const isOpen = cardElement.classList.contains('open');
    
    // Close other open cards for clean interface
    document.querySelectorAll('.scenario-card').forEach(card => {
        card.classList.remove('open');
    });

    // Toggle current
    if (!isOpen) {
        cardElement.classList.add('open');
    }
}

// Prompt Generator Data
const promptTemplates = {
    quiz: {
        label1: "測驗學科 / 範圍",
        placeholder1: "例如：國中一年級 英文現在進行式單字與文法",
        label2: "題目數量與題型",
        placeholder2: "例如：15題選擇題，附上標準答案與詳細解析",
        label3: "特殊要求 (選填)",
        placeholder3: "例如：融入日常生活購物的情境，排版整潔",
        template: "請幫我出一份針對「{param-1}」的測驗題，共有「{param-2}」。\n特殊要求：「{param-3}」。\n請使用 Markdown 語法排版，考卷本體與答案解析分開，方便我直接列印發給學生。"
    },
    seat: {
        label1: "班級人數 / 學生名單",
        placeholder1: "例如：30人，男女各半，名單包含座號",
        label2: "座位排數 (寬 * 深)",
        placeholder2: "例如：分成 5 排，每排 6 個座位",
        label3: "限制條件 (選填)",
        placeholder3: "例如：1號與5號常講話需分開、視力不佳的12號需坐前兩排",
        template: "我需要為我的班級重新安排座位，總人數為「{param-1}」，座位格式為「{param-2}」。\n排座位限制條件如下：\n- 「{param-3}」\n請依此規則幫我設計一份最佳座位表，並以網格表格（Markdown table）呈現，方便我投影給全班看。"
    },
    parent: {
        label1: "溝通對象與學生姓名",
        placeholder1: "例如：小明的家長（小明是一位國小四年級生）",
        label2: "溝通主題 / 具體事件",
        placeholder2: "例如：小明這週有三次未交數學作業，且上課常與鄰座同學講話",
        label3: "期望家長配合事項 (選填)",
        placeholder3: "例如：回家後督促每日作業進度，並於聯絡簿上簽名確認",
        template: "請以一位溫柔、專業且關懷學生的班導師口吻，寫一封親師溝通信給「{param-1}」。\n需要溝通的具體事件是：「{param-2}」。\n我希望能對家長表達我們的共同目標是攜手幫助孩子，並請家長協助：「{param-3}」。\n請提供一封語氣得體、結構清晰且具建設性的親師信草稿，長度約 250 字。"
    },
    flashcard: {
        label1: "教學學科與主題",
        placeholder1: "例如：國小三年級 自然科太陽系八大行星",
        label2: "卡片數量",
        placeholder2: "例如：8張字卡（行星英文名、中文名、特徵）",
        label3: "互動網頁樣式 (選填)",
        placeholder3: "例如：深色背景，點擊卡片會有 3D 翻轉效果顯示答案與小插圖",
        template: "我想為學生製作一份「{param-1}」的線上互動字卡教材，共有「{param-2}」張字卡。\n我希望這個教材是個單一的 HTML 網頁，樣式要求：「{param-3}」。\n請幫我編寫完整的 HTML, CSS 與 JavaScript 程式碼，並使用 inline styling。請確保可以直接用瀏覽器打開，點擊字卡即可翻轉並有動畫效果。"
    }
};

let currentPromptKey = 'quiz';

// Load Selected Prompt Template
function loadPrompt(key) {
    currentPromptKey = key;
    const templateData = promptTemplates[key];

    // Update active generator button styles
    const buttons = document.querySelectorAll('.gen-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick').includes(`'${key}'`)) {
            btn.classList.add('active');
        }
    });

    // Update labels and placeholders
    document.getElementById('input-param-label-1').innerText = templateData.label1;
    document.getElementById('param-1').placeholder = templateData.placeholder1;
    document.getElementById('param-1').value = '';

    document.getElementById('input-param-label-2').innerText = templateData.label2;
    document.getElementById('param-2').placeholder = templateData.placeholder2;
    document.getElementById('param-2').value = '';

    document.getElementById('input-param-label-3').innerText = templateData.label3;
    document.getElementById('param-3').placeholder = templateData.placeholder3;
    document.getElementById('param-3').value = '';

    // Update Output
    updateGeneratedPrompt();
}

// Generate Prompt Live
function updateGeneratedPrompt() {
    const templateData = promptTemplates[currentPromptKey];
    let p1 = document.getElementById('param-1').value.trim();
    let p2 = document.getElementById('param-2').value.trim();
    let p3 = document.getElementById('param-3').value.trim();

    // Fill placeholders if empty
    if (!p1) p1 = templateData.placeholder1.replace('例如：', '');
    if (!p2) p2 = templateData.placeholder2.replace('例如：', '');
    if (!p3) p3 = templateData.placeholder3.replace('例如：', '無特殊要求');

    let result = templateData.template
        .replace('{param-1}', p1)
        .replace('{param-2}', p2)
        .replace('{param-3}', p3);

    document.getElementById('prompt-result-text').value = result;
}

// Copy to Clipboard
function copyPromptText() {
    const textarea = document.getElementById('prompt-result-text');
    textarea.select();
    textarea.setSelectionRange(0, 99999); // For mobile devices

    navigator.clipboard.writeText(textarea.value)
        .then(() => {
            const copyBtn = document.querySelector('.btn-copy');
            const originalHTML = copyBtn.innerHTML;
            
            // Temporary feedback styling
            copyBtn.innerHTML = `<i class="fa-solid fa-check"></i> 已複製！`;
            copyBtn.style.backgroundColor = 'var(--success-bg)';
            copyBtn.style.color = 'var(--success)';
            copyBtn.style.borderColor = 'rgba(16, 185, 129, 0.3)';

            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
                copyBtn.style.backgroundColor = '';
                copyBtn.style.color = '';
                copyBtn.style.borderColor = '';
            }, 2000);
        })
        .catch(err => {
            console.error('無法複製文字：', err);
            alert('複製失敗，請手動全選複製。');
        });
}
