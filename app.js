const HP_LEVELS_12 = [
    3000,
    9000,
    20000,
    45000,
    55000,
    75000,
    160000,
    200000,
    350000,
    750000,
    1150000,
    3000000
];

const HP_LEVELS_16 = [
    3000,
    9000,
    20000,
    45000,
    55000,
    75000,
    160000,
    200000,
    250000,
    650000,
    900000,
    1250000,
    2000000,
    2700000,
    4000000,
    7000000
];

const ATTACK_CYCLE_MINUTES = 15;
const WARNING_THRESHOLD_MINUTES = 10;
const MAX_SHIELDS = 3;
const DEFAULT_SHIELDS = 3;
const ALARM_INTERVAL_MS = 1400;
const TIMER_TICK_MS = 250;
const DAMAGE_PER_TOKEN = 60;

const i18n = {
    "zh-Hant": {
        home: "首頁",
        credit: "大佬群製作",
        customHpPlaceholder: "例如：5000000",
        minutesPlaceholder: "請輸入分鐘",
        stageInfo: "關卡資訊",
        appTitle: "首領戰計算機",
        language: "語言",
        version12: "12關版本",
        version16: "16關版本",
        customHp: "自訂怪物血量",
        customMonsterHp: "自訂怪物總血量",
        nextAttackWarning: "下次攻擊倒數",
        soundOn: "音效開",
        soundOff: "音效關",
        stopAlarm: "關閉警報",
        inputArea: "資料輸入區",
        battleSettings: "戰鬥狀態設定",
        reset: "重置",
        expectedKillTokens: "預計擊殺所需代幣",
        monsterCurrentHp: "怪物目前血量",
        nextAttackMinutes: "下次攻擊時間，分鐘",
        monsterMaxHp: "怪物總血量",
        monsterRemainingHp: "怪物剩餘血量",
        nextAttackCountdown: "下次攻擊剩餘時間",
        shieldCount: "盾牌數量",
        fullAttackCycle: "完整攻擊週期倒數",
        fullAttackCycleCountdown: "完整攻擊週期剩餘時間",
        ruleTitle: "攻擊規則",
        ruleText: "角色盾牌預設為 3。完整攻擊週期 = 下次攻擊時間 + 15 × 盾牌數量。輸入下次攻擊時間後才會開始倒數；下次攻擊倒數會先顯示輸入的時間，倒數完後每輪重新倒數 15 分鐘。當完整攻擊週期剩餘時間少於 10 分鐘時，警報會持續響起直到手動關閉。擊殺預估以 3 倍倍率計算：1 代幣約等於 60 怪物血量。",
        analysisIdle: "請輸入下次攻擊時間以啟動倒數與警報判斷。",
        analysisCounting: "倒數進行中。下次攻擊剩餘 {nextTime}，完整攻擊週期剩餘 {fullTime}。完整攻擊週期少於 10 分鐘時會啟動警報。",
        analysisAttackNow: "警報：完整攻擊週期剩餘時間少於 10 分鐘，警報將持續發出，直到你按下關閉警報！",
        analysisAlarmMuted: "警報已關閉，但目前完整攻擊週期仍少於 10 分鐘。",
        analysisFinished: "完整攻擊週期已結束，請重新輸入下次攻擊時間。",
        customStage: "自訂"
    },

    en: {
        home: "Home",
        credit: "Made by 大佬群",
        customHpPlaceholder: "e.g. 5000000",
        minutesPlaceholder: "Enter minutes",
        stageInfo: "Stage Info",
        appTitle: "Boss Battle Calculator",
        language: "Language",
        version12: "12-Stage Version",
        version16: "16-Stage Version",
        customHp: "Custom Monster HP",
        customMonsterHp: "Custom Monster Max HP",
        nextAttackWarning: "Next Attack Countdown",
        soundOn: "Sound On",
        soundOff: "Sound Off",
        stopAlarm: "Stop Alarm",
        inputArea: "Input Area",
        battleSettings: "Battle Status Settings",
        reset: "Reset",
        expectedKillTokens: "Expected Tokens to Defeat Monster",
        monsterCurrentHp: "Monster Current HP",
        nextAttackMinutes: "Next Attack Time, minutes",
        monsterMaxHp: "Monster Max HP",
        monsterRemainingHp: "Monster Remaining HP",
        nextAttackCountdown: "Next Attack Remaining",
        shieldCount: "Shield Count",
        fullAttackCycle: "Full Attack Cycle Countdown",
        fullAttackCycleCountdown: "Full Attack Cycle Remaining",
        ruleTitle: "Attack Rules",
        ruleText: "The character starts with 3 shields. Full attack cycle = next attack time + 15 × shield count. The countdown starts only after entering the next attack time. The next attack countdown first shows the entered time, then restarts as a 15-minute countdown after it reaches zero. When the full attack cycle remaining time is less than 10 minutes, the alarm keeps sounding until manually stopped. Kill estimation uses a 3x multiplier: 1 token equals about 60 monster HP.",
        analysisIdle: "Enter the next attack time to start countdown and alarm checking.",
        analysisCounting: "Countdown running. Next attack remaining: {nextTime}. Full attack cycle remaining: {fullTime}. Alarm starts when the full cycle is under 10 minutes.",
        analysisAttackNow: "Alert: full attack cycle remaining time is under 10 minutes. The alarm will continue until you press Stop Alarm!",
        analysisAlarmMuted: "Alarm stopped, but the full attack cycle is still under 10 minutes.",
        analysisFinished: "Full attack cycle has ended. Enter the next attack time again.",
        customStage: "Custom"
    },

    vi: {
        home: "Trang chủ",
        credit: "Thực hiện bởi 大佬群",
        customHpPlaceholder: "Ví dụ: 5000000",
        minutesPlaceholder: "Nhập số phút",
        stageInfo: "Thông tin ải",
        appTitle: "Máy tính Boss Battle",
        language: "Ngôn ngữ",
        version12: "Phiên bản 12 ải",
        version16: "Phiên bản 16 ải",
        customHp: "Máu quái tùy chỉnh",
        customMonsterHp: "Máu tối đa tùy chỉnh của quái",
        nextAttackWarning: "Đếm ngược lần tấn công tiếp theo",
        soundOn: "Bật âm thanh",
        soundOff: "Tắt âm thanh",
        stopAlarm: "Tắt cảnh báo",
        inputArea: "Khu vực nhập dữ liệu",
        battleSettings: "Thiết lập trạng thái chiến đấu",
        reset: "Đặt lại",
        expectedKillTokens: "Token dự kiến cần để hạ quái",
        monsterCurrentHp: "Máu hiện tại của quái",
        nextAttackMinutes: "Thời gian tấn công tiếp theo, phút",
        monsterMaxHp: "Máu tối đa của quái",
        monsterRemainingHp: "Máu còn lại của quái",
        nextAttackCountdown: "Thời gian còn lại đến lần tấn công",
        shieldCount: "Số khiên",
        fullAttackCycle: "Đếm ngược chu kỳ tấn công đầy đủ",
        fullAttackCycleCountdown: "Thời gian còn lại của chu kỳ đầy đủ",
        ruleTitle: "Quy tắc tấn công",
        ruleText: "Nhân vật mặc định có 3 khiên. Chu kỳ tấn công đầy đủ = thời gian tấn công tiếp theo + 15 × số khiên. Bộ đếm chỉ bắt đầu sau khi nhập thời gian tấn công tiếp theo. Đếm ngược lần tấn công tiếp theo trước tiên hiển thị thời gian đã nhập, sau đó khởi động lại thành bộ đếm 15 phút sau khi về 0. Khi thời gian còn lại của chu kỳ tấn công đầy đủ dưới 10 phút, cảnh báo sẽ tiếp tục cho đến khi tắt thủ công. Ước tính tiêu diệt dùng hệ số 3x: 1 token tương đương khoảng 60 máu quái.",
        analysisIdle: "Nhập thời gian tấn công tiếp theo để bắt đầu đếm ngược và kiểm tra cảnh báo.",
        analysisCounting: "Đang đếm ngược. Lần tấn công tiếp theo còn {nextTime}. Chu kỳ đầy đủ còn {fullTime}. Cảnh báo sẽ bắt đầu khi chu kỳ đầy đủ dưới 10 phút.",
        analysisAttackNow: "Cảnh báo: chu kỳ tấn công đầy đủ còn dưới 10 phút. Cảnh báo sẽ tiếp tục cho đến khi bạn nhấn Tắt cảnh báo!",
        analysisAlarmMuted: "Đã tắt cảnh báo, nhưng chu kỳ tấn công đầy đủ vẫn dưới 10 phút.",
        analysisFinished: "Chu kỳ tấn công đầy đủ đã kết thúc. Hãy nhập lại thời gian tấn công tiếp theo.",
        customStage: "Tùy chỉnh"
    },

    ja: {
        home: "ホーム",
        credit: "大佬群 制作",
        customHpPlaceholder: "例：5000000",
        minutesPlaceholder: "分を入力",
        stageInfo: "ステージ情報",
        appTitle: "ボスバトル計算機",
        language: "言語",
        version12: "12ステージ版",
        version16: "16ステージ版",
        customHp: "カスタムHP",
        customMonsterHp: "モンスターの最大HPを設定",
        nextAttackWarning: "次の攻撃まで",
        soundOn: "サウンドON",
        soundOff: "サウンドOFF",
        stopAlarm: "アラームを止める",
        inputArea: "データ入力",
        battleSettings: "バトル状況の設定",
        reset: "リセット",
        expectedKillTokens: "撃破に必要なトークン（目安）",
        monsterCurrentHp: "モンスターの現在HP",
        nextAttackMinutes: "次の攻撃までの時間（分）",
        monsterMaxHp: "モンスターの最大HP",
        monsterRemainingHp: "モンスターの残りHP",
        nextAttackCountdown: "次の攻撃までの残り時間",
        shieldCount: "シールド数",
        fullAttackCycle: "全攻撃サイクルの終了まで",
        fullAttackCycleCountdown: "全攻撃サイクルの残り時間",
        ruleTitle: "攻撃ルール",
        ruleText: "シールドは最初3個です。全攻撃サイクル = 次の攻撃までの時間 + 15 × シールド数。次の攻撃までの時間を入力するとカウントダウンが始まります。最初は入力した時間から数え、0になると以後は15分ごとに数え直します。全攻撃サイクルの残りが10分を切ると、手動で止めるまでアラームが鳴り続けます。撃破の目安は3倍ベットで計算：トークン1枚で約60ダメージ。",
        analysisIdle: "次の攻撃までの時間を入力すると、カウントダウンとアラーム判定が始まります。",
        analysisCounting: "カウントダウン中。次の攻撃まで {nextTime}、全攻撃サイクルの残り {fullTime}。残り10分を切るとアラームが鳴ります。",
        analysisAttackNow: "警告：全攻撃サイクルの残りが10分を切りました。「アラームを止める」を押すまで鳴り続けます！",
        analysisAlarmMuted: "アラームは停止中ですが、全攻撃サイクルの残りはまだ10分未満です。",
        analysisFinished: "全攻撃サイクルが終了しました。次の攻撃までの時間を入力し直してください。",
        customStage: "カスタム"
    },

    ko: {
        home: "홈",
        credit: "大佬群 제작",
        customHpPlaceholder: "예: 5000000",
        minutesPlaceholder: "분 입력",
        stageInfo: "스테이지 정보",
        appTitle: "보스전 계산기",
        language: "언어",
        version12: "12스테이지 버전",
        version16: "16스테이지 버전",
        customHp: "몬스터 체력 직접 설정",
        customMonsterHp: "몬스터 최대 체력 직접 입력",
        nextAttackWarning: "다음 공격까지",
        soundOn: "소리 켜짐",
        soundOff: "소리 꺼짐",
        stopAlarm: "알람 끄기",
        inputArea: "데이터 입력",
        battleSettings: "전투 상태 설정",
        reset: "초기화",
        expectedKillTokens: "처치에 필요한 예상 토큰",
        monsterCurrentHp: "몬스터 현재 체력",
        nextAttackMinutes: "다음 공격까지 시간(분)",
        monsterMaxHp: "몬스터 최대 체력",
        monsterRemainingHp: "몬스터 남은 체력",
        nextAttackCountdown: "다음 공격까지 남은 시간",
        shieldCount: "방패 수",
        fullAttackCycle: "전체 공격 주기 종료까지",
        fullAttackCycleCountdown: "전체 공격 주기 남은 시간",
        ruleTitle: "공격 규칙",
        ruleText: "방패는 기본 3개입니다. 전체 공격 주기 = 다음 공격까지 시간 + 15 × 방패 수. 다음 공격까지 시간을 입력해야 카운트다운이 시작됩니다. 처음에는 입력한 시간부터 세고, 0이 되면 이후 15분씩 다시 셉니다. 전체 공격 주기가 10분 미만으로 남으면 직접 끌 때까지 알람이 계속 울립니다. 처치 예상은 3배 베팅 기준으로, 토큰 1개당 몬스터 체력 약 60입니다.",
        analysisIdle: "다음 공격까지 시간을 입력하면 카운트다운과 알람 확인이 시작됩니다.",
        analysisCounting: "카운트다운 중입니다. 다음 공격까지 {nextTime}, 전체 공격 주기는 {fullTime} 남았습니다. 전체 주기가 10분 미만이 되면 알람이 울립니다.",
        analysisAttackNow: "경고: 전체 공격 주기가 10분 미만으로 남았습니다. 알람 끄기를 누를 때까지 알람이 계속 울립니다!",
        analysisAlarmMuted: "알람을 껐지만 전체 공격 주기는 아직 10분 미만입니다.",
        analysisFinished: "전체 공격 주기가 끝났습니다. 다음 공격까지 시간을 다시 입력하세요.",
        customStage: "직접 설정"
    },

    th: {
        home: "หน้าแรก",
        credit: "จัดทำโดย 大佬群",
        customHpPlaceholder: "เช่น 5000000",
        minutesPlaceholder: "กรอกจำนวนนาที",
        stageInfo: "ข้อมูลด่าน",
        appTitle: "เครื่องคำนวณบอส",
        language: "ภาษา",
        version12: "แบบ 12 ด่าน",
        version16: "แบบ 16 ด่าน",
        customHp: "กำหนด HP มอนสเตอร์เอง",
        customMonsterHp: "HP สูงสุดของมอนสเตอร์ที่กำหนดเอง",
        nextAttackWarning: "โจมตีครั้งถัดไปใน",
        soundOn: "เปิดเสียงอยู่",
        soundOff: "ปิดเสียงอยู่",
        stopAlarm: "ปิดสัญญาณเตือน",
        inputArea: "กรอกข้อมูล",
        battleSettings: "ตั้งค่าสถานะการต่อสู้",
        reset: "รีเซ็ต",
        expectedKillTokens: "โทเค็นที่คาดว่าต้องใช้",
        monsterCurrentHp: "HP ปัจจุบันของมอนสเตอร์",
        nextAttackMinutes: "เวลาถึงการโจมตีครั้งถัดไป (นาที)",
        monsterMaxHp: "HP สูงสุดของมอนสเตอร์",
        monsterRemainingHp: "HP ที่เหลือของมอนสเตอร์",
        nextAttackCountdown: "เวลาที่เหลือก่อนโจมตีครั้งถัดไป",
        shieldCount: "จำนวนโล่",
        fullAttackCycle: "นับถอยหลังรอบโจมตีทั้งหมด",
        fullAttackCycleCountdown: "เวลาที่เหลือของรอบโจมตีทั้งหมด",
        ruleTitle: "กติกาการโจมตี",
        ruleText: "เริ่มต้นมีโล่ 3 อัน รอบโจมตีทั้งหมด = เวลาถึงการโจมตีครั้งถัดไป + 15 × จำนวนโล่ ระบบจะเริ่มนับถอยหลังหลังจากกรอกเวลาถึงการโจมตีครั้งถัดไป โดยนับจากเวลาที่กรอกก่อน เมื่อครบแล้วจะนับใหม่รอบละ 15 นาที เมื่อรอบโจมตีทั้งหมดเหลือน้อยกว่า 10 นาที สัญญาณเตือนจะดังต่อเนื่องจนกว่าจะกดปิดเอง การประเมินจำนวนโทเค็นคิดที่ตัวคูณ 3 เท่า: 1 โทเค็นเท่ากับ HP มอนสเตอร์ประมาณ 60",
        analysisIdle: "กรอกเวลาถึงการโจมตีครั้งถัดไปเพื่อเริ่มนับถอยหลังและตรวจสอบสัญญาณเตือน",
        analysisCounting: "กำลังนับถอยหลัง โจมตีครั้งถัดไปในอีก {nextTime} รอบโจมตีทั้งหมดเหลือ {fullTime} สัญญาณเตือนจะดังเมื่อรอบทั้งหมดเหลือน้อยกว่า 10 นาที",
        analysisAttackNow: "เตือน: รอบโจมตีทั้งหมดเหลือน้อยกว่า 10 นาที สัญญาณเตือนจะดังจนกว่าคุณจะกดปิดสัญญาณเตือน!",
        analysisAlarmMuted: "ปิดสัญญาณเตือนแล้ว แต่รอบโจมตีทั้งหมดยังเหลือน้อยกว่า 10 นาที",
        analysisFinished: "รอบโจมตีทั้งหมดสิ้นสุดแล้ว กรุณากรอกเวลาถึงการโจมตีครั้งถัดไปอีกครั้ง",
        customStage: "กำหนดเอง"
    },

    id: {
        home: "Beranda",
        credit: "Dibuat oleh 大佬群",
        customHpPlaceholder: "Contoh: 5000000",
        minutesPlaceholder: "Isi menit",
        stageInfo: "Info Level",
        appTitle: "Kalkulator Boss Battle",
        language: "Bahasa",
        version12: "Versi 12 Level",
        version16: "Versi 16 Level",
        customHp: "Atur HP Monster Sendiri",
        customMonsterHp: "HP Maksimum Monster (Kustom)",
        nextAttackWarning: "Serangan Berikutnya",
        soundOn: "Suara Aktif",
        soundOff: "Suara Mati",
        stopAlarm: "Matikan Alarm",
        inputArea: "Input Data",
        battleSettings: "Pengaturan Status Pertarungan",
        reset: "Reset",
        expectedKillTokens: "Perkiraan Token untuk Mengalahkan Monster",
        monsterCurrentHp: "HP Monster Saat Ini",
        nextAttackMinutes: "Waktu ke Serangan Berikutnya (menit)",
        monsterMaxHp: "HP Maksimum Monster",
        monsterRemainingHp: "Sisa HP Monster",
        nextAttackCountdown: "Sisa Waktu ke Serangan Berikutnya",
        shieldCount: "Jumlah Perisai",
        fullAttackCycle: "Seluruh Siklus Serangan",
        fullAttackCycleCountdown: "Sisa Waktu Seluruh Siklus Serangan",
        ruleTitle: "Aturan Serangan",
        ruleText: "Karakter mulai dengan 3 perisai. Seluruh siklus serangan = waktu ke serangan berikutnya + 15 × jumlah perisai. Hitung mundur baru dimulai setelah waktu ke serangan berikutnya diisi. Hitungan pertama memakai waktu yang diisi, lalu diulang setiap 15 menit setelah mencapai nol. Jika sisa seluruh siklus kurang dari 10 menit, alarm terus berbunyi sampai dimatikan manual. Perkiraan token memakai pengali 3x: 1 token setara sekitar 60 HP monster.",
        analysisIdle: "Isi waktu ke serangan berikutnya untuk memulai hitung mundur dan pengecekan alarm.",
        analysisCounting: "Hitung mundur berjalan. Serangan berikutnya dalam {nextTime}. Sisa seluruh siklus {fullTime}. Alarm berbunyi saat sisa siklus kurang dari 10 menit.",
        analysisAttackNow: "Peringatan: sisa seluruh siklus serangan kurang dari 10 menit. Alarm terus berbunyi sampai kamu menekan Matikan Alarm!",
        analysisAlarmMuted: "Alarm sudah dimatikan, tetapi sisa seluruh siklus serangan masih kurang dari 10 menit.",
        analysisFinished: "Seluruh siklus serangan sudah selesai. Isi lagi waktu ke serangan berikutnya.",
        customStage: "Kustom"
    },

    es: {
        home: "Inicio",
        credit: "Creado por 大佬群",
        customHpPlaceholder: "Ej.: 5000000",
        minutesPlaceholder: "Introduce los minutos",
        stageInfo: "Información de la etapa",
        appTitle: "Calculadora de jefe",
        language: "Idioma",
        version12: "Versión de 12 etapas",
        version16: "Versión de 16 etapas",
        customHp: "Vida del monstruo personalizada",
        customMonsterHp: "Vida máxima personalizada del monstruo",
        nextAttackWarning: "Próximo ataque en",
        soundOn: "Sonido activado",
        soundOff: "Sonido desactivado",
        stopAlarm: "Detener alarma",
        inputArea: "Entrada de datos",
        battleSettings: "Estado del combate",
        reset: "Restablecer",
        expectedKillTokens: "Fichas estimadas para derrotar al monstruo",
        monsterCurrentHp: "Vida actual del monstruo",
        nextAttackMinutes: "Tiempo hasta el próximo ataque (minutos)",
        monsterMaxHp: "Vida máxima del monstruo",
        monsterRemainingHp: "Vida restante del monstruo",
        nextAttackCountdown: "Tiempo restante hasta el próximo ataque",
        shieldCount: "Escudos",
        fullAttackCycle: "Ciclo completo de ataques",
        fullAttackCycleCountdown: "Tiempo restante del ciclo completo",
        ruleTitle: "Reglas de ataque",
        ruleText: "El personaje empieza con 3 escudos. Ciclo completo de ataques = tiempo hasta el próximo ataque + 15 × número de escudos. La cuenta atrás empieza al introducir el tiempo hasta el próximo ataque: primero cuenta el tiempo introducido y, al llegar a cero, se reinicia cada 15 minutos. Cuando quedan menos de 10 minutos del ciclo completo, la alarma suena hasta que la detengas. La estimación usa el multiplicador x3: 1 ficha equivale a unos 60 puntos de vida del monstruo.",
        analysisIdle: "Introduce el tiempo hasta el próximo ataque para iniciar la cuenta atrás y la alarma.",
        analysisCounting: "Cuenta atrás en marcha. Próximo ataque en {nextTime}. Quedan {fullTime} del ciclo completo. La alarma sonará cuando queden menos de 10 minutos del ciclo.",
        analysisAttackNow: "Alerta: quedan menos de 10 minutos del ciclo completo de ataques. ¡La alarma sonará hasta que pulses Detener alarma!",
        analysisAlarmMuted: "Alarma detenida, pero aún quedan menos de 10 minutos del ciclo completo de ataques.",
        analysisFinished: "El ciclo completo de ataques ha terminado. Vuelve a introducir el tiempo hasta el próximo ataque.",
        customStage: "Personalizado"
    },

    pt: {
        home: "Início",
        credit: "Criado por 大佬群",
        customHpPlaceholder: "Ex.: 5000000",
        minutesPlaceholder: "Informe os minutos",
        stageInfo: "Informações da fase",
        appTitle: "Calculadora de chefe",
        language: "Idioma",
        version12: "Versão de 12 fases",
        version16: "Versão de 16 fases",
        customHp: "Vida do monstro personalizada",
        customMonsterHp: "Vida máxima personalizada do monstro",
        nextAttackWarning: "Próximo ataque em",
        soundOn: "Som ligado",
        soundOff: "Som desligado",
        stopAlarm: "Parar alarme",
        inputArea: "Entrada de dados",
        battleSettings: "Estado da batalha",
        reset: "Redefinir",
        expectedKillTokens: "Fichas estimadas para derrotar o monstro",
        monsterCurrentHp: "Vida atual do monstro",
        nextAttackMinutes: "Tempo até o próximo ataque (minutos)",
        monsterMaxHp: "Vida máxima do monstro",
        monsterRemainingHp: "Vida restante do monstro",
        nextAttackCountdown: "Tempo restante até o próximo ataque",
        shieldCount: "Escudos",
        fullAttackCycle: "Ciclo completo de ataques",
        fullAttackCycleCountdown: "Tempo restante do ciclo completo",
        ruleTitle: "Regras de ataque",
        ruleText: "O personagem começa com 3 escudos. Ciclo completo de ataques = tempo até o próximo ataque + 15 × número de escudos. A contagem começa quando você informa o tempo até o próximo ataque: primeiro conta o tempo informado e, ao chegar a zero, reinicia a cada 15 minutos. Quando faltam menos de 10 minutos para o fim do ciclo completo, o alarme toca até você desligá-lo. A estimativa usa o multiplicador de 3x: 1 ficha equivale a cerca de 60 pontos de vida do monstro.",
        analysisIdle: "Informe o tempo até o próximo ataque para iniciar a contagem e o alarme.",
        analysisCounting: "Contagem em andamento. Próximo ataque em {nextTime}. Restam {fullTime} do ciclo completo. O alarme toca quando faltarem menos de 10 minutos do ciclo.",
        analysisAttackNow: "Alerta: faltam menos de 10 minutos do ciclo completo de ataques. O alarme vai tocar até você apertar Parar alarme!",
        analysisAlarmMuted: "Alarme desligado, mas ainda faltam menos de 10 minutos do ciclo completo de ataques.",
        analysisFinished: "O ciclo completo de ataques terminou. Informe novamente o tempo até o próximo ataque.",
        customStage: "Personalizado"
    }
};

// 手機版語言按鈕上的短名稱
const LANGUAGE_SHORT = {
    "zh-Hant": "中文",
    en: "EN",
    vi: "VI",
    ja: "JA",
    ko: "KO",
    th: "TH",
    id: "ID",
    es: "ES",
    pt: "PT"
};

const DEFAULT_LANGUAGE = "zh-Hant";

/** 全站（所有攻略頁）共用的語言設定，只在使用者手動切換時寫入 */
const SHARED_LANGUAGE_KEY = "coin999_lang";

/** 舊版只給本頁用的語言設定，只讀不寫 */
const OLD_LANGUAGE_KEY = "monsterWarningLang";

function matchLanguage(value) {
    const code = String(value || "");

    if (/^zh/i.test(code)) return "zh-Hant";
    if (/^pt/i.test(code)) return "pt";

    return Object.hasOwn(i18n, code) ? code : null;
}

function readStoredLanguage(key) {
    try {
        return matchLanguage(localStorage.getItem(key));
    } catch {
        return null;
    }
}

function getInitialLanguage() {
    return matchLanguage(new URLSearchParams(location.search).get("lang")) ||
        readStoredLanguage(SHARED_LANGUAGE_KEY) ||
        readStoredLanguage(OLD_LANGUAGE_KEY) ||
        DEFAULT_LANGUAGE;
}

let state = {
    language: getInitialLanguage(),
    version: 12,
    stageIndex: 0,
    customMode: false,

    monsterMaxHp: HP_LEVELS_12[0],
    monsterCurrentHp: HP_LEVELS_12[0],

    shields: DEFAULT_SHIELDS,

    /**
     * 使用者輸入的下次攻擊時間，單位：分鐘。
     * null 代表尚未輸入，因此不開始倒數。
     */
    nextAttackMinutes: null,

    /**
     * 是否已經因為「下次攻擊時間變更」啟動倒數。
     */
    hasStartedCountdown: false,

    nextAttackEndTimestamp: null,
    fullAttackCycleEndTimestamp: null,

    nextAttackRemainingSeconds: 0,
    fullAttackCycleRemainingSeconds: 0,

    soundEnabled: true,
    alarmMutedByUser: false
};

let audioContext = null;
let alarmInterval = null;
let timerInterval = null;

const dom = {
    languageSelect: document.getElementById("languageSelect"),
    languageShort: document.getElementById("languageShort"),

    version12Btn: document.getElementById("version12Btn"),
    version16Btn: document.getElementById("version16Btn"),
    customModeBtn: document.getElementById("customModeBtn"),
    stageScroll: document.getElementById("stageScroll"),
    customHpWrap: document.getElementById("customHpWrap"),
    customHpInput: document.getElementById("customHpInput"),

    currentStageBadge: document.getElementById("currentStageBadge"),

    shieldMinusBtn: document.getElementById("shieldMinusBtn"),
    shieldPlusBtn: document.getElementById("shieldPlusBtn"),
    shieldText: document.getElementById("shieldText"),

    monsterCurrentHpInput: document.getElementById("monsterCurrentHpInput"),
    monsterHpBar: document.getElementById("monsterHpBar"),
    monsterHpText: document.getElementById("monsterHpText"),

    nextAttackMinutesInput: document.getElementById("nextAttackMinutesInput"),

    nextAttackDisplay: document.getElementById("nextAttackDisplay"),
    fullAttackCycleDisplay: document.getElementById("fullAttackCycleDisplay"),
    soundToggleBtn: document.getElementById("soundToggleBtn"),

    monsterMaxHpResult: document.getElementById("monsterMaxHpResult"),
    monsterRemainingHpResult: document.getElementById("monsterRemainingHpResult"),
    nextAttackMinutesResult: document.getElementById("nextAttackMinutesResult"),
    shieldCountResult: document.getElementById("shieldCountResult"),
    expectedKillTokensResult: document.getElementById("expectedKillTokensResult"),
    fullAttackCycleResult: document.getElementById("fullAttackCycleResult"),

    attackTimer: document.querySelector(".attack-timer"),
    analysisMessage: document.getElementById("analysisMessage"),

    resetBtn: document.getElementById("resetBtn")
};

function t(key) {
    return i18n[state.language][key] || key;
}

function translateTemplate(key, data) {
    let text = t(key);

    Object.keys(data).forEach((name) => {
        text = text.replaceAll(`{${name}}`, data[name]);
    });

    return text;
}

function formatNumber(value) {
    const number = Number(value) || 0;
    return new Intl.NumberFormat().format(Math.round(number));
}

function formatTokenAmount(value) {
    const number = Number(value) || 0;

    return new Intl.NumberFormat(undefined, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 1
    }).format(number);
}

function formatCountdown(totalSeconds) {
    const safeSeconds = Math.max(0, Math.ceil(Number(totalSeconds) || 0));
    const hours = Math.floor(safeSeconds / 3600);
    const minutes = Math.floor((safeSeconds % 3600) / 60);
    const seconds = safeSeconds % 60;

    if (hours > 0) {
        return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function getDisplayCountdown(seconds) {
    if (!state.hasStartedCountdown) {
        return "--:--";
    }

    return formatCountdown(seconds);
}

function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}

function getNumber(input) {
    return Number(input.value) || 0;
}

function getCurrentHpList() {
    return state.version === 12 ? HP_LEVELS_12 : HP_LEVELS_16;
}

function calculateFullAttackCycleMinutes() {
    const nextAttack = Math.max(0, Number(state.nextAttackMinutes) || 0);
    const shields = clamp(state.shields, 0, MAX_SHIELDS);

    return nextAttack + ATTACK_CYCLE_MINUTES * shields;
}

function shouldTriggerAlarm() {
    if (!state.hasStartedCountdown) return false;

    return state.fullAttackCycleRemainingSeconds > 0 &&
        state.fullAttackCycleRemainingSeconds < WARNING_THRESHOLD_MINUTES * 60;
}

function calculateExpectedKillTokens() {
    const currentHp = clamp(state.monsterCurrentHp, 0, state.monsterMaxHp);

    return currentHp / DAMAGE_PER_TOKEN;
}

function restartAttackCountdown() {
    if (state.nextAttackMinutes === null || state.nextAttackMinutes < 0) {
        resetCountdownOnly();
        return;
    }

    const now = Date.now();

    state.hasStartedCountdown = true;
    state.alarmMutedByUser = false;

    const nextAttackSeconds = Math.max(0, state.nextAttackMinutes * 60);
    const fullAttackCycleSeconds = Math.max(0, calculateFullAttackCycleMinutes() * 60);

    state.nextAttackRemainingSeconds = nextAttackSeconds;
    state.fullAttackCycleRemainingSeconds = fullAttackCycleSeconds;

    state.nextAttackEndTimestamp = now + nextAttackSeconds * 1000;
    state.fullAttackCycleEndTimestamp = now + fullAttackCycleSeconds * 1000;

    startTimerLoop();
    updateAll();
}

function resetCountdownOnly() {
    state.hasStartedCountdown = false;
    state.nextAttackEndTimestamp = null;
    state.fullAttackCycleEndTimestamp = null;
    state.nextAttackRemainingSeconds = 0;
    state.fullAttackCycleRemainingSeconds = 0;
    state.alarmMutedByUser = false;

    stopAlarmSound();
    stopTimerLoop();
    updateAll(false);
}

function clearNextAttackInputAndCountdown() {
    state.nextAttackMinutes = null;

    state.hasStartedCountdown = false;
    state.nextAttackEndTimestamp = null;
    state.fullAttackCycleEndTimestamp = null;

    state.nextAttackRemainingSeconds = 0;
    state.fullAttackCycleRemainingSeconds = 0;

    state.alarmMutedByUser = false;

    stopAlarmSound();
    stopTimerLoop();

    dom.nextAttackMinutesInput.value = "";

    updateAll(false);
}

function startTimerLoop() {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
        tickCountdown();
    }, TIMER_TICK_MS);
}

function stopTimerLoop() {
    if (!timerInterval) return;

    clearInterval(timerInterval);
    timerInterval = null;
}

function tickCountdown() {
    if (!state.hasStartedCountdown) {
        stopTimerLoop();
        return;
    }

    const now = Date.now();

    if (state.fullAttackCycleEndTimestamp !== null) {
        state.fullAttackCycleRemainingSeconds = Math.max(
            0,
            Math.ceil((state.fullAttackCycleEndTimestamp - now) / 1000)
        );
    }

    if (state.nextAttackEndTimestamp !== null) {
        state.nextAttackRemainingSeconds = Math.max(
            0,
            Math.ceil((state.nextAttackEndTimestamp - now) / 1000)
        );
    }

    if (
        state.hasStartedCountdown &&
        state.fullAttackCycleRemainingSeconds > 0 &&
        state.nextAttackRemainingSeconds <= 0
    ) {
        const nextCycleSeconds = Math.min(
            ATTACK_CYCLE_MINUTES * 60,
            state.fullAttackCycleRemainingSeconds
        );

        state.nextAttackRemainingSeconds = nextCycleSeconds;
        state.nextAttackEndTimestamp = now + nextCycleSeconds * 1000;
    }

    syncAlarmWithCurrentState();

    if (state.fullAttackCycleRemainingSeconds <= 0) {
        state.nextAttackRemainingSeconds = 0;
        stopTimerLoop();
    }

    updateAll(false);
}

function applyLanguage() {
    document.documentElement.lang = state.language;
    document.title = t("appTitle");
    dom.languageSelect.value = state.language;
    dom.languageShort.textContent = LANGUAGE_SHORT[state.language];

    document.querySelectorAll("[data-i18n]").forEach((node) => {
        const key = node.dataset.i18n;
        node.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
        node.placeholder = t(node.dataset.i18nPlaceholder);
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
        node.setAttribute("aria-label", t(node.dataset.i18nAriaLabel));
    });

    renderStages();
    updateSoundButton();
    updateAll();
}

/** 使用者手動選語言：寫入共用設定，並移除網址的 ?lang= 以免重新整理後被蓋回 */
function chooseLanguage(language) {
    state.language = language;

    try {
        localStorage.setItem(SHARED_LANGUAGE_KEY, language);
    } catch {
        // 無法儲存時仍可切換本次顯示的語言
    }

    const url = new URL(location.href);

    if (url.searchParams.has("lang")) {
        url.searchParams.delete("lang");
        history.replaceState(history.state, "", url);
    }

    applyLanguage();
}

function setVersion(version) {
    state.customMode = false;
    state.version = version;
    state.stageIndex = 0;

    const hpList = getCurrentHpList();

    state.monsterMaxHp = hpList[0];
    state.monsterCurrentHp = hpList[0];

    dom.customHpWrap.classList.add("hidden");

    updateVersionButtons();
    renderStages();
    syncInputs();
    updateAll();
}

function enableCustomMode() {
    state.customMode = true;

    const customHp = Math.max(1, getNumber(dom.customHpInput) || state.monsterMaxHp || 3000);

    state.monsterMaxHp = customHp;
    state.monsterCurrentHp = customHp;

    dom.customHpWrap.classList.remove("hidden");

    updateVersionButtons();
    renderStages();
    syncInputs();
    updateAll();
}

function updateVersionButtons() {
    dom.version12Btn.classList.toggle("active", !state.customMode && state.version === 12);
    dom.version16Btn.classList.toggle("active", !state.customMode && state.version === 16);
    dom.customModeBtn.classList.toggle("active", state.customMode);
}

function renderStages() {
    dom.stageScroll.innerHTML = "";

    if (state.customMode) {
        const button = document.createElement("button");
        button.className = "stage-btn active";
        button.textContent = t("customStage");
        dom.stageScroll.appendChild(button);
        return;
    }

    const hpList = getCurrentHpList();

    hpList.forEach((hp, index) => {
        const button = document.createElement("button");
        button.className = `stage-btn ${index === state.stageIndex ? "active" : ""}`;
        button.textContent = index + 1;
        button.title = formatNumber(hp);

        button.addEventListener("click", () => {
            state.stageIndex = index;
            state.monsterMaxHp = hp;
            state.monsterCurrentHp = hp;

            renderStages();
            syncInputs();
            updateAll();
        });

        dom.stageScroll.appendChild(button);
    });
}

function syncInputs() {
    dom.monsterCurrentHpInput.value = state.monsterCurrentHp;

    if (state.nextAttackMinutes === null) {
        dom.nextAttackMinutesInput.value = "";
    } else {
        dom.nextAttackMinutesInput.value = state.nextAttackMinutes;
    }

    if (state.customMode) {
        dom.customHpInput.value = state.monsterMaxHp;
    }
}

function updateCurrentStageBadge() {
    if (state.customMode) {
        dom.currentStageBadge.textContent = "★";
    } else {
        dom.currentStageBadge.textContent = state.stageIndex + 1;
    }
}

function updateMonsterHp() {
    state.monsterCurrentHp = clamp(state.monsterCurrentHp, 0, state.monsterMaxHp);

    const percent = state.monsterMaxHp > 0
        ? clamp((state.monsterCurrentHp / state.monsterMaxHp) * 100, 0, 100)
        : 0;

    dom.monsterHpBar.style.width = `${percent}%`;
    dom.monsterHpText.textContent = `${formatNumber(state.monsterCurrentHp)} / ${formatNumber(state.monsterMaxHp)}`;
    dom.monsterCurrentHpInput.value = state.monsterCurrentHp;
}

function updateShield() {
    state.shields = clamp(state.shields, 0, MAX_SHIELDS);

    dom.shieldText.textContent = `${state.shields} / ${MAX_SHIELDS}`;
    dom.shieldCountResult.textContent = `${state.shields} / ${MAX_SHIELDS}`;
}

function updateAttackInfo() {
    const nextAttackText = getDisplayCountdown(state.nextAttackRemainingSeconds);
    const fullCycleText = getDisplayCountdown(state.fullAttackCycleRemainingSeconds);

    dom.nextAttackDisplay.textContent = nextAttackText;
    dom.fullAttackCycleDisplay.textContent = fullCycleText;

    dom.nextAttackMinutesResult.textContent = nextAttackText;
    dom.fullAttackCycleResult.textContent = fullCycleText;

    updateAnalysis();
    syncAlarmWithCurrentState();
}

function updateResults() {
    const expectedKillTokens = calculateExpectedKillTokens();

    dom.monsterMaxHpResult.textContent = formatNumber(state.monsterMaxHp);
    dom.monsterRemainingHpResult.textContent = formatNumber(state.monsterCurrentHp);

    if (dom.expectedKillTokensResult) {
        dom.expectedKillTokensResult.textContent = formatTokenAmount(expectedKillTokens);
    }
}

function updateAnalysis() {
    const message = dom.analysisMessage;
    const isAlarm = shouldTriggerAlarm();

    message.className = "analysis-message";
    dom.attackTimer.classList.remove("warning");

    if (!state.hasStartedCountdown) {
        message.textContent = t("analysisIdle");
        message.classList.add("warn");
        return;
    }

    if (state.fullAttackCycleRemainingSeconds <= 0) {
        message.textContent = t("analysisFinished");
        message.classList.add("warn");
        dom.attackTimer.classList.remove("warning");
        return;
    }

    if (isAlarm) {
        dom.attackTimer.classList.add("warning");

        if (state.alarmMutedByUser || !state.soundEnabled) {
            message.textContent = t("analysisAlarmMuted");
            message.classList.add("warn");
        } else {
            message.textContent = t("analysisAttackNow");
            message.classList.add("bad");
        }

        return;
    }

    message.textContent = translateTemplate("analysisCounting", {
        nextTime: formatCountdown(state.nextAttackRemainingSeconds),
        fullTime: formatCountdown(state.fullAttackCycleRemainingSeconds)
    });

    message.classList.add("good");
}

function syncAlarmWithCurrentState() {
    const isAlarm = shouldTriggerAlarm();

    if (!isAlarm) {
        stopAlarmSound();

        if (state.fullAttackCycleRemainingSeconds >= WARNING_THRESHOLD_MINUTES * 60) {
            state.alarmMutedByUser = false;
        }

        return;
    }

    if (!state.soundEnabled || state.alarmMutedByUser) {
        stopAlarmSound();
        return;
    }

    startAlarmSound();
}

function startAlarmSound() {
    if (alarmInterval) return;

    playBeep();

    alarmInterval = setInterval(() => {
        playBeep();

        if ("vibrate" in navigator) {
            navigator.vibrate([150, 80, 150]);
        }
    }, ALARM_INTERVAL_MS);
}

function stopAlarmSound() {
    if (!alarmInterval) return;

    clearInterval(alarmInterval);
    alarmInterval = null;
}

function updateSoundButton() {
    const isAlarm = shouldTriggerAlarm();

    if (
        isAlarm &&
        state.soundEnabled &&
        !state.alarmMutedByUser
    ) {
        dom.soundToggleBtn.textContent = t("stopAlarm");
        dom.soundToggleBtn.classList.remove("sound-off");
        dom.soundToggleBtn.classList.add("sound-on");
        return;
    }

    dom.soundToggleBtn.textContent = state.soundEnabled ? t("soundOn") : t("soundOff");
    dom.soundToggleBtn.classList.toggle("sound-on", state.soundEnabled);
    dom.soundToggleBtn.classList.toggle("sound-off", !state.soundEnabled);
}

function updateAll(syncInputValues = true) {
    updateCurrentStageBadge();
    updateMonsterHp();
    updateShield();
    updateResults();
    updateAttackInfo();
    updateSoundButton();

    if (syncInputValues) {
        syncInputs();
    }
}

function handleCustomHpChange() {
    const customHp = Math.max(1, getNumber(dom.customHpInput));

    state.customMode = true;
    state.monsterMaxHp = customHp;
    state.monsterCurrentHp = clamp(state.monsterCurrentHp, 0, customHp);

    if (state.monsterCurrentHp === 0 || state.monsterCurrentHp > customHp) {
        state.monsterCurrentHp = customHp;
    }

    updateVersionButtons();
    renderStages();
    syncInputs();
    updateAll();
}

function resetAll() {
    if (state.customMode) {
        const customHp = Math.max(1, getNumber(dom.customHpInput) || 3000);
        state.monsterMaxHp = customHp;
        state.monsterCurrentHp = customHp;
    } else {
        const hpList = getCurrentHpList();
        state.monsterMaxHp = hpList[state.stageIndex];
        state.monsterCurrentHp = state.monsterMaxHp;
    }

    state.shields = DEFAULT_SHIELDS;
    state.nextAttackMinutes = null;

    state.hasStartedCountdown = false;
    state.nextAttackEndTimestamp = null;
    state.fullAttackCycleEndTimestamp = null;

    state.nextAttackRemainingSeconds = 0;
    state.fullAttackCycleRemainingSeconds = 0;

    state.soundEnabled = true;
    state.alarmMutedByUser = false;

    stopAlarmSound();
    stopTimerLoop();

    syncInputs();
    updateAll();
}

function playBeep() {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;

        if (!AudioContext) return;

        audioContext = audioContext || new AudioContext();

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(880, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(520, audioContext.currentTime + 0.28);

        gain.gain.setValueAtTime(0.28, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.32);

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.32);
    } catch (error) {
        console.error(error);
    }
}

function bindEvents() {
    dom.languageSelect.addEventListener("change", (event) => {
        chooseLanguage(event.target.value);
    });

    dom.version12Btn.addEventListener("click", () => setVersion(12));
    dom.version16Btn.addEventListener("click", () => setVersion(16));
    dom.customModeBtn.addEventListener("click", enableCustomMode);

    dom.customHpInput.addEventListener("input", handleCustomHpChange);

    dom.monsterCurrentHpInput.addEventListener("input", () => {
        state.monsterCurrentHp = getNumber(dom.monsterCurrentHpInput);
        updateAll(false);
    });

    dom.nextAttackMinutesInput.addEventListener("input", () => {
        const rawValue = dom.nextAttackMinutesInput.value.trim();

        if (rawValue === "") {
            state.nextAttackMinutes = null;
            resetCountdownOnly();
            return;
        }

        state.nextAttackMinutes = Math.max(0, Number(rawValue) || 0);
        restartAttackCountdown();
    });

    dom.shieldMinusBtn.addEventListener("click", () => {
        state.shields = clamp(state.shields - 1, 0, MAX_SHIELDS);

        if (state.nextAttackMinutes !== null) {
            restartAttackCountdown();
        } else {
            updateAll();
        }
    });

    dom.shieldPlusBtn.addEventListener("click", () => {
        state.shields = clamp(state.shields + 1, 0, MAX_SHIELDS);

        if (state.nextAttackMinutes !== null) {
            restartAttackCountdown();
        } else {
            updateAll();
        }
    });

    dom.soundToggleBtn.addEventListener("click", () => {
        const isAlarm = shouldTriggerAlarm();

        if (
            isAlarm &&
            state.soundEnabled &&
            !state.alarmMutedByUser
        ) {
            state.alarmMutedByUser = true;
            stopAlarmSound();

            clearNextAttackInputAndCountdown();

            return;
        }

        state.soundEnabled = !state.soundEnabled;

        if (!state.soundEnabled) {
            state.alarmMutedByUser = true;
            stopAlarmSound();
        } else if (!isAlarm) {
            state.alarmMutedByUser = false;
        }

        updateAll(false);
    });

    dom.resetBtn.addEventListener("click", resetAll);

    window.addEventListener("beforeunload", () => {
        stopAlarmSound();
        stopTimerLoop();
    });

    // 按「上一頁」從瀏覽器快取回來：恢復倒數，並套用在其他頁面改過的語言
    window.addEventListener("pageshow", (event) => {
        if (!event.persisted) return;

        if (state.hasStartedCountdown) {
            startTimerLoop();
        }

        const language = readStoredLanguage(SHARED_LANGUAGE_KEY);

        if (language && language !== state.language) {
            state.language = language;
            applyLanguage();
        }
    });
}

function init() {
    bindEvents();
    updateVersionButtons();
    renderStages();
    syncInputs();
    applyLanguage();
    updateAll();
}

init();
