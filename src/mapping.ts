import { Transfer as TransferEvent } from "../generated/DemoContract/DemoContract";
import { Transfer } from "../generated/schema";

export function handleTransfer(event: TransferEvent): void {
  const id = event.transaction.hash.toHex() + "-" + event.logIndex.toString();
  let entity = new Transfer(id);

  entity.from = event.params.from;
  entity.to = event.params.to;
  entity.value = event.params.value;
  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}
