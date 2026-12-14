![时遇见地 · 城市服务预约平台，微信小程序、H5 与运营工作台](images/cover.jpg)

<p align="center">
  <strong>SHIYU　/　City Service Booking</strong><br>
  <a href="#产品体验">产品体验</a>　·　<a href="#工程设计">工程设计</a>　·　<a href="#档期实验">档期实验</a>　·　<a href="#english">English</a>
</p>

# 时遇见地

一次城市跟拍，从挑选时间到确认交付，预约人、向导和客服各自需要看到什么？

我围绕这个问题做了时遇。预约人可以查看服务、选择向导、沟通安排，向导可以管理报价和档期。遇到改期或退款时，客服能从会话找到相关订单，核对双方已经确认的内容。

**个人全栈项目**　·　微信小程序　/　Vue 3　/　Vite　/　Node.js　/　CloudBase

这里展示产品界面、工程设计和一个[可以离线运行的档期示例](#档期实验)。界面取自本地演示环境，人物、订单和经营数字均为模拟数据。完整业务源码独立维护。

## 产品体验

### 从服务详情到订单

| 01　查看档期 | 02　沟通安排 | 03　跟踪订单 |
| :---: | :---: | :---: |
| [![向导详情中的服务范围、作品与档期](images/detail.jpg)](images/detail.jpg) | [![订单会话中的时间和地点](images/chat.jpg)](images/chat.jpg) | [![预约人按进度查看订单](images/orders.jpg)](images/orders.jpg) |

聊天页顶部保留当前订单。双方讨论时间和地点时，可以直接回看已确认的安排。预约人从订单列表进入会话，向导则可以从档期找到同一张订单。

<details>
<summary><strong>换到向导视角，看看工作日程</strong></summary>

| 待处理的预约 | 已确认的档期 |
| :---: | :---: |
| [![向导首页](images/guide.jpg)](images/guide.jpg) | [![向导的日程与订单入口](images/schedule.jpg)](images/schedule.jpg) |

</details>

### 运营工作台

客服每天打开工作台，先看有哪些事需要处理。改期申请、资料审核和售后争议按类型进入待办，收款、退款和结算数据分开呈现。

[![运营工作台的待办、审核与订单概览，使用模拟数据](images/dashboard.jpg)](images/dashboard.jpg)

## 工程设计

| 设计问题 | 我的做法 |
| --- | --- |
| 小程序和 H5 怎么共用页面？ | 在构建阶段把可复用的 WXML 结构转换为 Vue 模板。把导航、输入和图片加载等平台差异集中在适配组件中。 |
| 如何判断一笔订单进展到哪一步？ | 分开记录服务进度和付款进度。确认时间、收到款项、完成服务分别更新，界面根据当前角色给出下一步操作。 |
| 客服主动联系会改变订单吗？ | 联系记录可以关联订单。只有用户进入相应的售后流程时才处理争议，普通沟通保留原有订单进度。 |
| 没有微信环境怎么验证界面？ | H5 通过本地模拟数据切换预约人和向导。工作台使用独立的模拟接口，能重复呈现相同的待办场景。 |

## 档期实验

**如果下一单从 14:00 开始，12:30 还能约多久？** 试着把 90 分钟改成 120 分钟。原先的选择会与已有行程冲突，页面随即清除选择，给出仍然可用的时间。

[![外滩建筑漫步档期演示，橙色标记当前选择，斜纹标记已占时段](images/demo.png)](images/demo.png)

[下载示例 ZIP](https://github.com/SHAAY191441990/shiyu/archive/refs/heads/main.zip) 后解压，双击 [index.html](index.html) 即可体验。页面只在本地计算，不发送预约请求。

[时间工具](slots.js) 将时刻转换成分钟，再用左闭右开区间判断是否重叠。这样，上一单在 14:00 结束，下一单就能够在 14:00 开始。示例把档期简化为单日，按半小时生成候选起点。

使用 Node.js 18 或更高版本运行 [5 个测试](slots.test.js)，无需安装依赖。

```sh
node --test slots.test.js
```

## English

**Shiyu** is my full-stack project for booking local experiences such as city walks and photography sessions. It connects a WeChat Mini Program, a Vue mobile web app and an operations console. The gallery uses simulated data.

This portfolio includes a small scheduling demo. Open `index.html` locally, change the duration and see how adjacent bookings affect available start times. The full application is maintained privately.
