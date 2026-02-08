document.addEventListener('DOMContentLoaded', () => {
    // --- Получение элементов ---
    const nicknameInput = document.getElementById('nickname-input');
    const serverSelect = document.getElementById('server-select');
    const playButton = document.getElementById('play-button');

    const settingsBtn = document.getElementById('settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    
    const verifyFilesBtn = document.getElementById('verify-files-btn');
    const progressContainer = document.getElementById('verify-progress-container');
    const progressBar = document.getElementById('verify-progress-bar');
    const verifyStatus = document.getElementById('verify-status');

    // --- Валидация для кнопки "Играть" ---
    function validateInputs() {
        const isNicknameValid = nicknameInput.value.trim().length > 0;
        const isServerValid = serverSelect.value !== "";
        
        playButton.disabled = !(isNicknameValid && isServerValid);
    }

    nicknameInput.addEventListener('input', validateInputs);
    serverSelect.addEventListener('change', validateInputs);

    // --- Логика модального окна настроек ---
    settingsBtn.addEventListener('click', () => {
        settingsModal.classList.add('active');
    });

    closeModalBtn.addEventListener('click', () => {
        settingsModal.classList.remove('active');
    });

    // --- Симуляция проверки файлов ---
    verifyFilesBtn.addEventListener('click', () => {
        progressContainer.style.display = 'block';
        progressBar.style.width = '0%';
        verifyStatus.textContent = 'Проверка файлов... 0%';
        verifyFilesBtn.disabled = true;

        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            progressBar.style.width = progress + '%';
            verifyStatus.textContent = `Проверка файлов... ${progress}%`;
            
            if (progress >= 100) {
                clearInterval(interval);
                verifyStatus.textContent = 'Все файлы в порядке!';
                setTimeout(() => {
                    progressContainer.style.display = 'none';
                    verifyFilesBtn.disabled = false;
                }, 2000);
            }
        }, 200);
    });

    // --- Демонстрация нажатия кнопки "Играть" ---
    playButton.addEventListener('click', () => {
        if (!playButton.disabled) {
            alert(`Запуск игры на сервере "${serverSelect.options[serverSelect.selectedIndex].text}" с ником "${nicknameInput.value}"... (демонстрация)`);
        }
    });
});
