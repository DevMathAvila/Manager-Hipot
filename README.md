# Manager Hipot

Aplicacao React + Vite para controle de tempo dos Hipots, com backend Express em modo producao, persistencia em arquivo JSON e relatorios diarios salvos em TXT e CSV.

## Endereco da aplicacao

Depois de instalada como servico, a aplicacao fica disponivel em:

```text
http://localhost:3000
```

## Desenvolvimento

Instalar dependencias:

```bash
npm install
```

Rodar frontend + backend localmente:

```bash
npm run dev
```

## Producao

Gerar build otimizado:

```bash
npm run build
```

Subir o servidor de producao manualmente:

```bash
npm run start
```

## Instalacao como servico systemd

Execute:

```bash
sudo bash install-service.sh
```

O script faz:

- `npm install`
- `npm run build`
- gera/copiar o servico `manager-hipot.service` para `/etc/systemd/system/`
- `systemctl daemon-reload`
- `systemctl enable manager-hipot`
- `systemctl start manager-hipot`

## Comandos uteis do servico

Ver status:

```bash
systemctl status manager-hipot
```

Ver logs em tempo real:

```bash
journalctl -u manager-hipot -f
```

Parar o servico:

```bash
systemctl stop manager-hipot
```

Reiniciar o servico:

```bash
systemctl restart manager-hipot
```

## Estrutura principal

```text
dist/                  build de producao do frontend
data/timers.json       estado persistido do backend
reports/               relatorios TXT e CSV
server.js              servidor Express de producao
install-service.sh     instalacao do servico
manager-hipot.service  unit file de referencia
```

## Observacoes

- O backend e a fonte de verdade do estado dos cronometros.
- O polling automatico das 16:40 roda no backend, sem depender do navegador aberto.
- A pasta `reports/` e criada automaticamente se nao existir.
