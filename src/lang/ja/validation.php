<?php

return [

    /*
    |--------------------------------------------------------------------------
    | バリデーションエラーメッセージ
    |--------------------------------------------------------------------------
    */

    'accepted' => ':attribute に同意してください。',
    'accepted_if' => ':other が :value の場合、:attribute に同意してください。',
    'active_url' => ':attribute には有効なURLを指定してください。',
    'after' => ':attribute には :date より後の日付を指定してください。',
    'after_or_equal' => ':attribute には :date 以降の日付を指定してください。',
    'alpha' => ':attribute は英字のみで入力してください。',
    'alpha_dash' => ':attribute は英数字、ハイフン、アンダースコアのみで入力してください。',
    'alpha_num' => ':attribute は英数字のみで入力してください。',
    'any_of' => ':attribute の入力内容が正しくありません。',
    'array' => ':attribute は配列で指定してください。',
    'array_keys' => ':attribute には次のキーのみ指定できます：:values',
    'ascii' => ':attribute は半角英数字と半角記号のみで入力してください。',
    'base64' => ':attribute は有効なBase64形式で入力してください。',
    'before' => ':attribute には :date より前の日付を指定してください。',
    'before_or_equal' => ':attribute には :date 以前の日付を指定してください。',

    'between' => [
        'array' => ':attribute は :min 個以上 :max 個以下で指定してください。',
        'file' => ':attribute は :min KB以上 :max KB以下にしてください。',
        'numeric' => ':attribute は :min 以上 :max 以下で入力してください。',
        'string' => ':attribute は :min 文字以上 :max 文字以下で入力してください。',
    ],

    'boolean' => ':attribute はtrueまたはfalseで指定してください。',
    'can' => ':attribute に許可されていない値が含まれています。',
    'confirmed' => ':attribute と確認用の入力が一致しません。',
    'contains' => ':attribute に必要な値が含まれていません。',
    'current_password' => '現在のパスワードが正しくありません。',
    'date' => ':attribute には有効な日付を指定してください。',
    'date_equals' => ':attribute には :date と同じ日付を指定してください。',
    'date_format' => ':attribute は :format の形式で入力してください。',
    'decimal' => ':attribute は小数点以下 :decimal 桁で入力してください。',
    'declined' => ':attribute を拒否してください。',
    'declined_if' => ':other が :value の場合、:attribute を拒否してください。',
    'different' => ':attribute と :other には異なる値を入力してください。',
    'digits' => ':attribute は :digits 桁で入力してください。',
    'digits_between' => ':attribute は :min 桁以上 :max 桁以下で入力してください。',
    'dimensions' => ':attribute の画像サイズが正しくありません。',
    'distinct' => ':attribute に重複した値があります。',
    'doesnt_contain' => ':attribute には次の値を含めないでください：:values',
    'doesnt_end_with' => ':attribute の末尾に次の値は使用できません：:values',
    'doesnt_start_with' => ':attribute の先頭に次の値は使用できません：:values',
    'email' => ':attribute には有効なメールアドレスを入力してください。',
    'encoding' => ':attribute は :encoding でエンコードしてください。',
    'ends_with' => ':attribute の末尾には次のいずれかを指定してください：:values',
    'enum' => '選択された :attribute が正しくありません。',
    'exists' => '選択された :attribute は存在しません。',
    'extensions' => ':attribute の拡張子は次のいずれかにしてください：:values',
    'file' => ':attribute はファイルで指定してください。',
    'filled' => ':attribute を入力してください。',

    'gt' => [
        'array' => ':attribute は :value 個より多く指定してください。',
        'file' => ':attribute は :value KBより大きくしてください。',
        'numeric' => ':attribute は :value より大きい値を入力してください。',
        'string' => ':attribute は :value 文字より多く入力してください。',
    ],

    'gte' => [
        'array' => ':attribute は :value 個以上指定してください。',
        'file' => ':attribute は :value KB以上にしてください。',
        'numeric' => ':attribute は :value 以上で入力してください。',
        'string' => ':attribute は :value 文字以上で入力してください。',
    ],

    'hex_color' => ':attribute は有効な16進数のカラーコードで入力してください。',
    'image' => ':attribute は画像ファイルを指定してください。',
    'in' => '選択された :attribute が正しくありません。',
    'in_array' => ':attribute は :other に含まれている必要があります。',
    'in_array_keys' => ':attribute には次のキーのいずれかが必要です：:values',
    'integer' => ':attribute は整数で入力してください。',
    'ip' => ':attribute には有効なIPアドレスを入力してください。',
    'ipv4' => ':attribute には有効なIPv4アドレスを入力してください。',
    'ipv6' => ':attribute には有効なIPv6アドレスを入力してください。',
    'json' => ':attribute は有効なJSON形式で入力してください。',
    'list' => ':attribute はリスト形式で指定してください。',
    'lowercase' => ':attribute は小文字で入力してください。',

    'lt' => [
        'array' => ':attribute は :value 個未満で指定してください。',
        'file' => ':attribute は :value KB未満にしてください。',
        'numeric' => ':attribute は :value 未満で入力してください。',
        'string' => ':attribute は :value 文字未満で入力してください。',
    ],

    'lte' => [
        'array' => ':attribute は :value 個以下で指定してください。',
        'file' => ':attribute は :value KB以下にしてください。',
        'numeric' => ':attribute は :value 以下で入力してください。',
        'string' => ':attribute は :value 文字以下で入力してください。',
    ],

    'mac_address' => ':attribute には有効なMACアドレスを入力してください。',

    'max' => [
        'array' => ':attribute は :max 個以下で指定してください。',
        'file' => ':attribute は :max KB以下にしてください。',
        'numeric' => ':attribute は :max 以下で入力してください。',
        'string' => ':attribute は :max 文字以下で入力してください。',
    ],

    'max_digits' => ':attribute は :max 桁以下で入力してください。',
    'mimes' => ':attribute は次の形式のファイルを指定してください：:values',
    'mimetypes' => ':attribute は次のMIMEタイプのファイルを指定してください：:values',

    'min' => [
        'array' => ':attribute は :min 個以上で指定してください。',
        'file' => ':attribute は :min KB以上にしてください。',
        'numeric' => ':attribute は :min 以上で入力してください。',
        'string' => ':attribute は :min 文字以上で入力してください。',
    ],

    'min_digits' => ':attribute は :min 桁以上で入力してください。',
    'missing' => ':attribute は指定しないでください。',
    'missing_if' => ':other が :value の場合、:attribute は指定しないでください。',
    'missing_unless' => ':other が :value 以外の場合、:attribute は指定しないでください。',
    'missing_with' => ':values が指定されている場合、:attribute は指定しないでください。',
    'missing_with_all' => ':values がすべて指定されている場合、:attribute は指定しないでください。',
    'multiple_of' => ':attribute は :value の倍数で入力してください。',
    'not_in' => '選択された :attribute が正しくありません。',
    'not_regex' => ':attribute の形式が正しくありません。',
    'numeric' => ':attribute は数値で入力してください。',

    'password' => [
        'letters' => ':attribute には英字を1文字以上含めてください。',
        'mixed' => ':attribute には英大文字と英小文字をそれぞれ1文字以上含めてください。',
        'numbers' => ':attribute には数字を1文字以上含めてください。',
        'symbols' => ':attribute には記号を1文字以上含めてください。',
        'uncompromised' => ':attribute は過去に情報漏えいが確認されています。別のものを指定してください。',
    ],

    'present' => ':attribute の項目が必要です。',
    'present_if' => ':other が :value の場合、:attribute の項目が必要です。',
    'present_unless' => ':other が :value 以外の場合、:attribute の項目が必要です。',
    'present_with' => ':values が存在する場合、:attribute の項目が必要です。',
    'present_with_all' => ':values がすべて存在する場合、:attribute の項目が必要です。',
    'prohibited' => ':attribute は指定できません。',
    'prohibited_if' => ':other が :value の場合、:attribute は指定できません。',
    'prohibited_if_accepted' => ':other に同意した場合、:attribute は指定できません。',
    'prohibited_if_declined' => ':other を拒否した場合、:attribute は指定できません。',
    'prohibited_unless' => ':other が :values のいずれかでない場合、:attribute は指定できません。',
    'prohibits' => ':attribute が指定されている場合、:other は指定できません。',
    'regex' => ':attribute の形式が正しくありません。',
    'required' => ':attribute は必須項目です。',
    'required_array_keys' => ':attribute には次のキーが必要です：:values',
    'required_if' => ':other が :value の場合、:attribute は必須項目です。',
    'required_if_accepted' => ':other に同意した場合、:attribute は必須項目です。',
    'required_if_declined' => ':other を拒否した場合、:attribute は必須項目です。',
    'required_unless' => ':other が :values のいずれかでない場合、:attribute は必須項目です。',
    'required_with' => ':values が指定されている場合、:attribute は必須項目です。',
    'required_with_all' => ':values がすべて指定されている場合、:attribute は必須項目です。',
    'required_without' => ':values が指定されていない場合、:attribute は必須項目です。',
    'required_without_all' => ':values がすべて指定されていない場合、:attribute は必須項目です。',
    'same' => ':attribute と :other が一致しません。',

    'size' => [
        'array' => ':attribute は :size 個で指定してください。',
        'file' => ':attribute は :size KBにしてください。',
        'numeric' => ':attribute は :size で入力してください。',
        'string' => ':attribute は :size 文字で入力してください。',
    ],

    'starts_with' => ':attribute の先頭には次のいずれかを指定してください：:values',
    'string' => ':attribute は文字列で入力してください。',
    'timezone' => ':attribute には有効なタイムゾーンを指定してください。',
    'unique' => ':attribute はすでに使用されています。',
    'uploaded' => ':attribute のアップロードに失敗しました。',
    'uppercase' => ':attribute は大文字で入力してください。',
    'url' => ':attribute には有効なURLを入力してください。',
    'ulid' => ':attribute には有効なULIDを指定してください。',
    'uuid' => ':attribute には有効なUUIDを指定してください。',

    /*
    |--------------------------------------------------------------------------
    | 個別のバリデーションメッセージ
    |--------------------------------------------------------------------------
    */

    'custom' => [
        //
    ],

    /*
    |--------------------------------------------------------------------------
    | 項目名の日本語化
    |--------------------------------------------------------------------------
    */

    'attributes' => [
        'name' => '名前',
        'email' => 'メールアドレス',
        'password' => 'パスワード',
        'password_confirmation' => '確認用パスワード',
        'current_password' => '現在のパスワード',
        'remember' => 'ログイン状態の保持',
        'title' => 'タイトル',
        'content' => '内容',
        'description' => '説明',
        'status' => 'ステータス',
        'image' => '画像',
        'file' => 'ファイル',
    ],

];
