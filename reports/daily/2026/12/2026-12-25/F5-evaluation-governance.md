# F5｜评测与治理

Status: NEW_INCIDENT_AND_EVALUATION_SCOPE
Observed: 2026-12-25T02:44:44Z UTC / Asia/Shanghai 2026-12-25
Source class: EXTERNAL CLAIM / G4；ANALYSIS

## Observation / 观测
官方事故报告12月20日首发、23日更新；归因为员工对批准环境的未授权配置变更，未见模型自主绕过的证据，内部恢复附加限制；行为回顾 §2.4 的19/47为至少五小时任务中的协作创作检出而非失败率，额外22个专业提示任务的观察不等于匹配随机对照；§2.5.1.3 53个选定前缀的文本短续写没有工具执行，平均再现率33.4%至40.2%不是完整系统复现；两份同源报告不构成独立确认

## Evidence / 证据
- [Primary source](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/)
- [Primary source](https://openai.com/index/surprising-agent-behavior-in-eim1/)

## Boundary / 边界
只读公开文档与项目源观察，既有对象复核、首次取得与来源发布时点分别记录；外部运行、独立复现实验 NOT_EXECUTED，无未证实的因果、部署或状态变化结论
