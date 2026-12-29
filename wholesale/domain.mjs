// Wholesale domain logic; integer IQD and grams.
export function quote(lines, catalog) {
 const totals={packs:0,pieces:0,iqd:0,grams:0};
 const used=new Map();
 for(const line of lines){
  const p=catalog.find(p=>p.id===line.id);
  if(!p) throw Error("Unknown product");
  for(const n of [line.quantity,p.packSize,p.packPrice,p.stockPieces]) if(!Number.isSafeInteger(n)||n<0) throw Error("Invalid quantity or price");
  if(!line.quantity||!p.packSize) throw Error("Empty pack");
  const pieces=line.quantity*p.packSize;
  const count=(used.get(p.id)||0)+pieces;
  if(count>p.stockPieces) throw Error("Insufficient stock");
  used.set(p.id,count);
  totals.packs+=line.quantity; totals.pieces+=pieces; totals.iqd+=line.quantity*p.packPrice;
  if(p.pieceGrams==null) totals.grams=null;
  else {if(!Number.isSafeInteger(p.pieceGrams)||p.pieceGrams<0) throw Error("Invalid weight"); if(totals.grams!==null) totals.grams+=pieces*p.pieceGrams;}
  if(Object.values(totals).some(n=>n!==null&&!Number.isSafeInteger(n))) throw Error("Overflow");
 }
 return totals;
}
