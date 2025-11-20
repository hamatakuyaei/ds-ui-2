# 東京高専Dormsystem UI画面遷移図（改訂版）

**作成日:** 2025年11月20日  **版数:** 2.1（現行UI反映）  **プロジェクト:** Dormsystem

## 1. 全ユーザー共通フロー（認証）

```mermaid
flowchart TD
    Start([アクセス]) --> CheckAuth{認証済み?}
    
    CheckAuth -- No --> Login[<b>ログイン画面</b><br/>- 学籍番号/Pass<br/>- 2要素認証（管理者）]
    Login -- 成功 --> Redirect{ロール判定}
    
    CheckAuth -- Yes --> Redirect
    
    Redirect -- 寮生（Mobile） --> StudentMobileHome[ホーム（ボトムタブ）]
    Redirect -- 寮生（PC） --> StudentPCHome[ホーム（サイドバー）]
    Redirect -- 管理者 --> AdminDash
    
    Login -- パスワード忘れ --> PwResetReq[再設定リクエスト]
    PwResetReq --> PwResetSent[メール送信完了]
    PwResetSent -- メールリンク --> PwResetForm[新パスワード設定]
    PwResetForm --> Login

```

## 2. 寮生用アプリ（Mobile / PWA）

### 2.1. メインナビゲーション （Bottom Tab）

```mermaid
flowchart TD
    subgraph TabBar [ボトムタブ （現行6項目）]
        HomeIcon[🏠 ホーム]
        ReqIcon[📝 申請]
        BoardIcon[💬 掲示板]
        CalIcon[📅 カレンダー・お知らせ]
        LibIcon[📚 図書]
        SetIcon[⚙️ 設定]
    end

    %% ホーム
    HomeIcon --> Dashboard[<b>ダッシュボード</b>]
    Dashboard --> TimeBlock[時計+次の点呼]
    Dashboard --> PointCard[ポイント/警告書閾値]
    Dashboard --> TodaySchedule[今日の予定]
    Dashboard --> DashAnnouncements[お知らせ（簡易）]
    
    Dashboard -- 外泊中 --> CheckInBtn[<b>「帰寮しました」ボタン</b>]
    CheckInBtn --> CheckInDone[帰寮完了・保護者通知]

    CalIcon --> CalPage[カレンダー・お知らせページ]
    CalPage --> CalGrid[カレンダー領域]
    CalPage --> AnnList[お知らせ一覧]
    AnnList -- Click --> AnnModal[モーダル詳細]

    %% 申請
    ReqIcon --> ReqHistory[申請履歴]
    ReqHistory --> Filter[絞り込み: 承認済/却下/申請中]
    ReqHistory --> NewReqFAB[＋ 新規申請]
    
    NewReqFAB -- 欠食届 --> MealForm[<b>欠食届フォーム</b><br/>- 日付選択<br/>- 返金額試算]
    NewReqFAB -- 休日外泊 --> HolidayForm[<b>休日外泊届</b><br/>- 実家住所自動入力]
    NewReqFAB -- 特別外泊 --> SpecialForm[<b>特別外泊願</b><br/>- 理由記述]
    
    MealForm & HolidayForm & SpecialForm --> ReqConfirm[確認画面] --> ReqDone[送信完了]

    %% 掲示板
    BoardIcon --> BoardTop[掲示板]
    BoardTop --> ThreadList[スレッド一覧]
    ThreadList -- 検索 --> ThreadSearch[検索結果]
    ThreadList --> ThreadDetail[スレッド詳細]
    ThreadDetail --> PostReply[返信投稿]
    BoardTop --> NewThread[新規スレッド作成]

    %% メニュー・機能
    SetIcon --> Settings[設定]
    Settings --> ThemeToggle[テーマ切替]
    Settings --> PwChange[パスワード変更モーダル]
    Settings --> AccountLink[アカウント詳細]
    AccountLink --> AccountPage[アカウント]

    LibIcon --> LibTop[図書 （未実装UI骨格）]
    LibTop --> LibHistory[貸借履歴（予定）]

    PrintTop[Webプリント（予定）] --> UploadFlow[アップロード→印刷予約]
    PrintTop --> FileSelect[ファイル選択] --> UploadCheck[サイズ確認] --> PrintDone[印刷予約完了]
    
    BoardTop --> ThreadList[スレッド一覧（予定）]
    ThreadList --> ThreadDetail[詳細]
    ThreadDetail --> ReplyModal[返信 + 添付]
    BarcodeScan -- 貸出可 --> RentBtn[借りる]
    BarcodeScan -- 借用中 --> ReturnBtn[返す]
    LibTop -- 履歴 --> LibHistory[貸借履歴]
    
    ReqHistory --> NewReq[新規申請フォーム（欠食/外泊予定）]
    NewReq --> ReqConfirm[確認]
    ReqConfirm --> ReqDone[完了]
    
    MenuList -- 履歴 --> PointLog[ポイント・指導履歴]
```

## 3. 寮生用PC版（Desktop）

### 3.1. PCレイアウト （Side Bar + 2 Pane）

```mermaid
flowchart TD
    subgraph SideBar [左サイドバー （現行）]
        PC_Home[ホーム]
        PC_Req[申請]
        PC_Board[掲示板]
        PC_Cal[カレンダー・お知らせ]
        PC_Other[その他（印刷/図書/設定）]
    end

    %% ホーム
    PC_Home --> PC_Dash[ダッシュボード]
    PC_Dash --> PC_TimeBlock[時計+次の点呼]
    PC_Dash --> PC_PointCard[ポイントカード]
    PC_Dash --> PC_TodaySchedule[今日の予定]
    PC_Dash --> PC_Announce[お知らせ簡易]

    %% 掲示板 （Split View）
    PC_Board --> BoardSingleView[掲示板単一ビュー（現行）]
    BoardSingleView --> PostArea[投稿UI]
    BoardSingleView --> AttachmentInput[添付（単一）]
    BoardSingleView --> FutureTwoPane[2ペイン（予定）]

    %% 申請
    PC_Req --> PC_ReqTable[申請履歴（予定）]
    PC_ReqTable --> PC_ReqForm[申請フォーム]

    %% 印刷 （Drag & Drop）
    PC_Other --> PC_Print[Webプリント（予定）]
    PC_Other --> PC_Library[図書（予定）]
    PC_Other --> PC_Settings[設定]
    PC_Settings --> PC_Theme[テーマ切替]
    PC_Settings --> PC_Account[アカウント]
```

## 4. 管理者用（Admin Web - 予定）

### 4.1. 管理フロー

```mermaid
flowchart TD
    subgraph AdminSide [管理者メニュー]
        Ad_Dash[📊 ダッシュボード]
        Ad_Task[✅ 承認タスク]
        Ad_Student[👥 学生管理]
        Ad_Info[📢 お知らせ]
        Ad_Sys[⚙️ システム]
    end

    %% ダッシュボード
    Ad_Dash --> Ad_Home[<b>管理者ホーム</b><br/>- 外泊者数<br/>- 要注意学生]

    %% 承認
    Ad_Task --> TaskList[承認待ち一覧（欠食/外泊）]
    TaskList -- 欠食届 --> BulkApprove[<b>一括承認</b>]
    TaskList -- 外泊届 --> DetailCheck[詳細確認] --> SingleAction[承認/却下]

    %% 学生管理・ポイント
    Ad_Student --> StudentSearch[学生検索]
    StudentSearch --> StudentProfile[学生詳細]
    
    StudentProfile -- ポイント付与 --> AddPoint[ポイント入力]
    AddPoint --> ConfirmPoint[確認] --> MimamailSent[保護者通知]
    
    StudentProfile -- 履歴訂正 --> EditPoint[<b>訂正/削除</b>]
    EditPoint --> EditReason[理由入力] --> CorrectionMail[訂正メール送信]

    %% お知らせ
    Ad_Info --> InfoList[配信履歴]
    Ad_Info --> NewInfo[<b>お知らせ作成</b>]
        NewInfo --> MultiPost[連携先選択（外部Webhook）] --> Publish[配信]
```

## 5. モーダル / ダイアログフロー
```mermaid
flowchart TD
    AnnList[お知らせ一覧] -- Click --> AnnModal[モーダル詳細]
    AnnModal -- 閉じる --> AnnList
    PwChangeBtn[設定:パスワード変更] --> PwModal[変更モーダル]
    PwModal --> PwSubmit[送信]
    PwSubmit --> PwDone[成功トースト]
    PwModal -- キャンセル --> Settings
```

## 6. 未読バッジ更新フロー（暫定）
```mermaid
sequenceDiagram
    participant UI as Frontend
    participant State as useState
    UI->>State: 初期Announcements配列ロード
    UI->>UI: ユーザークリック
    UI->>State: 該当要素 isUnread=false に更新
    State-->>UI: 再レンダリング / 未読件数減少表示
    Note over UI,State: API未接続のためフロントのみ反映
```

## 7. 廃止/変更一覧
| 初版要素 | 現行 | コメント |
| --- | --- | --- |
| 右側常駐ウィジェット | ダッシュボード統合 | 情報重複回避 |
| クイック申請 | 削除 | 動線一本化 |
| カレンダー/お知らせタブ | 横並び2カラム | 同時閲覧性優先 |

## 8. 今後拡張フロー（例示）
```mermaid
flowchart LR
    Ext_Events[行事イベント登録（Admin）] --> API --> CalPage[カレンダー表示]
    CalPage --> AnnGen[重要イベント -> 自動お知らせ生成]
    AnnGen --> AnnList
```

---
（End of Document）

    %% システム
    Ad_Sys --> MasterData[マスタ管理]
    Ad_Sys --> AuditLog[監査ログ確認]
```