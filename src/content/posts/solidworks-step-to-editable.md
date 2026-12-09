---
title: "【SolidWorks】如何將 Step 零件轉為可編輯文件"
description: "用 AI 生成或在網上下載的 .step 零件，在 SolidWorks 裡右擊打不開也改不動。先 Break Link 脫離外部連結，再跑一次特徵識別，就能變回可編輯的零件。"
pubDate: 2026-12-09
tags: ["機械", "SolidWorks"]
draft: false
---

有時用 AI 生成零件，或在網上找的開源模型，手上只有一個 `.step` 文件。右擊零件會發現打不開，也無法編輯，想微調細節很不方便。

![](/images/solidworks-step-to-editable/1.png)

以下為轉換方法：

1. 右擊它的上一級文件。

   ![](/images/solidworks-step-to-editable/2.png)

2. 點擊 Break Link。

   ![](/images/solidworks-step-to-editable/3.png)

3. 此時再次右擊零件，可以看到出現了打開選項，點擊打開。

   ![](/images/solidworks-step-to-editable/4.png)

4. 出現特徵識別彈窗，點擊確定。

   ![](/images/solidworks-step-to-editable/5.png)

5. 出現新窗口，點擊綠色勾勾。

   ![](/images/solidworks-step-to-editable/6.png)

此時就可以改動零件了。
