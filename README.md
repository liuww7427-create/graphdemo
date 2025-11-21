# The Graph 演示子图

一个最小示例，索引合约 `0x5d3a2eb5378ac4070f30448e37a0e6e5e762ab21` 的 `Transfer` 事件。

## 使用步骤

1. 获取 ABI  
   - 到对应测试网的区块浏览器打开合约地址，复制 Contract ABI，覆盖 `abi.json`。当前文件里是 ERC20 `Transfer` 事件的示例。
2. 更新网络和起始区块  
   - 将 `subgraph.yaml` 里的 `network:` 改为实际测试网名称（例如 `sepolia`/`goerli`/`holesky`）。  
   - 建议把 `startBlock` 填成合约部署区块高度，减少同步量。
3. 安装依赖  
   ```bash
   npm install
   ```
4. 生成类型并构建  
   ```bash
   npm run codegen
   npm run build
   ```
5. 部署  
   - 如果用 The Graph Studio/Hosted Service：执行 `graph auth`（填入密钥）后，`graph deploy --studio <subgraph-name>`。  
   - 如果对接自建 Graph Node：把节点的 `--node`/`--ipfs` 参数补齐后运行 `graph deploy`。

## 事件处理逻辑

`src/mapping.ts` 中的 `handleTransfer` 会为每条 `Transfer` 日志写入一个 `Transfer` 实体，包含 from/to/value、区块时间和交易哈希，可在查询时用 `id`（txHash-logIndex 拼接）保证唯一性。
