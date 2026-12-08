---
title: Markdown 寫作的幾個小習慣
description: 幾個讓筆記更好讀、也更好找的小規則。
pubDate: 2026-11-28
tags: [筆記, 技術]
---

寫了這麼久筆記，攢下幾個小習慣。不複雜，但挺有用。

## 一篇文章只講一件事

標題就是承諾。一篇講三個主題，等於三個都沒講透。

## 先寫「為什麼」

比先寫「怎麼做」更值得。過一陣子回頭看，操作步驟會過時，動機通常不會。

## 程式碼要能跑

貼出來的範例，最好是自己真的跑過的那一份。

```js
const posts = await getCollection('posts');
const sorted = posts.sort(
  (a, b) => b.data.pubDate - a.data.pubDate,
);
```

## 留一句自己的話

結尾別只是「以上」。加一句自己的判斷或感受，下次讀的人才認得這是誰寫的。
