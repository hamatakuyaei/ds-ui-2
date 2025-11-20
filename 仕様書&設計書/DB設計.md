# 東京高専Dormsystem データベース設計書（改訂版）

**作成日:** 2025年11月20日  **版数:** 1.1 (現行UI反映)  **プロジェクト:** Dormsystem

## 1. ER図 (更新)

新UIで追加された「未読お知らせ」「カレンダーイベント」「添付ファイル」「ポイント閾値管理」を統合。

```mermaid
erDiagram
    %% ユーザー / プロフィール
    User ||--|| StudentProfile : has
    User {
        string id PK
        string email UK
        string password_hash
        string role "STUDENT, STAFF, ADMIN"
        boolean is_active
        string mfa_secret
        datetime created_at
        datetime updated_at
    }
    StudentProfile {
        string user_id PK, FK
        string student_number UK
        string name
        int grade
        string class_name
        string room_number
        string parent_email
        boolean is_parent_email_verified
        datetime last_violation_date
        string theme_preference "LIGHT/DARK/SYSTEM"
    }

    %% ポイント履歴
    StudentProfile ||--o{ PointHistory : has
    PointHistory {
        int id PK
        string user_id FK
        decimal points "正:違反/貢献の加算量"
        string type "VIOLATION | CONTRIBUTION"
        string reason
        boolean is_active "リセット後false"
        datetime created_at
        string created_by FK
    }
    %% 指導履歴
    StudentProfile ||--o{ GuidanceHistory : receives
    GuidanceHistory {
        int id PK
        string user_id FK
        string level "WARNING | SPECIAL | LEAVE"
        string content
        datetime guidance_date
        string created_by FK
        datetime created_at
    }

    %% 申請（欠食 / 外泊）
    StudentProfile ||--o{ MealSkipRequest : submits
    MealSkipRequest {
        int id PK
        string user_id FK
        date target_date
        string meal_type "BREAKFAST|LUNCH|DINNER"
        string status "PENDING|APPROVED|REJECTED"
        string reason
        datetime deadline
        datetime created_at
        string approved_by FK
    }
    StudentProfile ||--o{ StayOverRequest : submits
    StayOverRequest {
        int id PK
        string user_id FK
        string type "HOLIDAY|SPECIAL"
        datetime start_date
        datetime end_date
        datetime actual_return_date
        string destination_address
        string reason
        string status "PENDING|APPROVED|REJECTED|RETURNED"
        datetime created_at
        string approved_by FK
    }

    %% お知らせ / 既読管理
    Announcement ||--o{ AnnouncementRead : tracked_by
    User ||--o{ AnnouncementRead : reads
    Announcement {
        int id PK
        string title
        text body
        string category "GENERAL|MAINTENANCE|RULES"
        boolean is_important
        datetime published_at
        datetime expires_at
    }
    AnnouncementRead {
        int announcement_id PK, FK
        string user_id PK, FK
        datetime read_at
    }

    %% カレンダーイベント
    CalendarEvent {
        int id PK
        string title
        string type "CLOSURE|ROLLCALL_CHANGE|EVENT"
        datetime start_at
        datetime end_at
        boolean all_day
        string meta_json "拡張情報(JSON)"
        datetime created_at
    }
    User ||--o{ CalendarEvent : "visibility (optional scope)"

    %% 掲示板（スレッド/投稿/添付）
    BoardThread ||--o{ BoardPost : has
    StudentProfile ||--o{ BoardThread : creates
    StudentProfile ||--o{ BoardPost : writes
    BoardThread {
        int id PK
        string user_id FK
        string title
        string category
        datetime created_at
        datetime updated_at
    }
    BoardPost {
        int id PK
        int thread_id FK
        string user_id FK
        text content
        datetime created_at
    }
    BoardPost ||--o{ Attachment : attaches
    Attachment {
        int id PK
        int post_id FK
        string file_url
        string file_name
        int file_size
        string mime_type
        datetime created_at
    }

    %% 書籍貸借
    Book ||--o{ BookLoan : history
    StudentProfile ||--o{ BookLoan : borrows
    Book {
        string isbn PK
        string title
        string author
        string status "AVAILABLE|LOANED"
        string location
    }
    BookLoan {
        int id PK
        string isbn FK
        string user_id FK
        datetime loaned_at
        datetime due_date
        datetime returned_at
    }
```

## 2. 変更点まとめ
| 旧 | 新 | 目的 |
| --- | --- | --- |
| Notification | Announcement | 用語統一（UIと一致） |
| NotificationRead | AnnouncementRead | 未読/既読管理継続 |
| 添付1URL | Attachmentテーブル | 複数ファイル対応/メタ保持 |
| 右側ウィジェット関連未定義 | 削除 | UI仕様変更（廃止） |
| theme未保持 | theme_preference追加 | ユーザーのテーマ永続化 |
| CalendarEvent未定義 | CalendarEvent追加 | 行事/閉寮/点呼変更統合 |

## 3. ポイント集計ロジック
```sql
-- 現在有効ポイント
SELECT COALESCE(SUM(points),0) AS current_points
FROM PointHistory
WHERE user_id = $1 AND is_active = TRUE;

-- 最終違反日更新（違反登録時）
UPDATE StudentProfile SET last_violation_date = NOW()
WHERE user_id = $1;

-- リセット対象抽出（深夜バッチ）
SELECT user_id FROM StudentProfile
WHERE last_violation_date <= (NOW() - INTERVAL '3 months');
```

## 4. インデックス設計
| テーブル | 推奨インデックス | 用途 |
| --- | --- | --- |
| PointHistory | (user_id, is_active), (user_id, created_at) | 集計 / 履歴表示 |
| GuidanceHistory | (user_id, guidance_date) | 時系列参照 |
| MealSkipRequest | (user_id, target_date), (status) | 締切チェック / フィルタ |
| StayOverRequest | (user_id, start_date), (status) | 現在外泊者抽出 |
| AnnouncementRead | (user_id, announcement_id) | 未読判定 |
| CalendarEvent | (start_at), (type) | 範囲検索 / 種別分類 |
| BoardThread | (category), (updated_at) | 一覧ソート |
| BoardPost | (thread_id, created_at) | スレッド展開 |

## 5. データ移行/初期投入
| 区分 | 内容 |
| --- | --- |
| 管理者作成 | 初期管理者 `admin` レコード投入 |
| 標準イベント | 学期行事 / 閉寮日 / 長期休暇イベント投入 |
| 初期お知らせ | システム利用ガイド / 問い合わせ先 |

## 6. ガバナンス/保持期間（案）
| データ | 保持期間 | 備考 |
| --- | --- | --- |
| PointHistory | 在学 + 1年 | 卒業後分析用（匿名化検討） |
| GuidanceHistory | 在学期間中 | 退寮勧告履歴保持 |
| Announcements | 1年 | 期限切れ定期パージ |
| Attachments | 1年 or 参照0→90日削除 | S3ライフサイクル |
| BookLoan | 3年 | 利用統計処理 |

## 7. セキュリティ注意点
| 項目 | リスク | 対策 |
| --- | --- | --- |
| 添付ファイル | 有害ファイル混入 | MIME検証 / 拡張子制限 / ウイルススキャン |
| ポイント改ざん | 不正増減 | RBAC + 監査ログ + 二重承認（高リスク操作） |
| 未読API乱用 | 過剰アクセス | レート制限 / ETagキャッシュ |

## 8. 今後検討事項
- CalendarEvent と Announcements の関連（イベント速報を自動お知らせ化）。
- BoardPost 通報/削除フラグ追加。
- Announcements の `expires_at` 経過後自動アーカイブ。

---
（End of Document）