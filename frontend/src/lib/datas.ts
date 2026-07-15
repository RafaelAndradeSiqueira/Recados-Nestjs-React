const data = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const hora = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
});

export function dataCurta(valor: string | Date) {
  return data.format(new Date(valor));
}

export function dataComHora(valor: string | Date) {
  const d = new Date(valor);
  return `${data.format(d)} às ${hora.format(d)}`;
}
