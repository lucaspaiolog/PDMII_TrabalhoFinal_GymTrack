#  GymTrack

Aplicativo mobile desenvolvido para registro e acompanhamento de treinos físicos, integrando recursos nativos do dispositivo. O aplicativo permite que o usuário atue como um gestor do seu próprio histórico de exercícios, registrando o tipo de treino, uma foto do momento, a localização onde o treino foi realizado e a data exata.

Este projeto foi desenvolvido como Trabalho Final da disciplina de **Dispositivos Móveis II**.

---

#  Funcionalidades

O GymTrack opera com um fluxo integrado de recursos:

##  Autenticação de Usuários
Sistema de login e cadastro seguro utilizando **Supabase Auth**. Cada usuário possui acesso apenas aos seus próprios registros de treino.

##  Acesso à Câmera
Permite tirar uma foto do treino ou equipamento, salvando a imagem em formato Base64.

##  Geolocalização
Após a captura da foto, o aplicativo aciona o GPS do dispositivo para registrar as coordenadas exatas (Latitude e Longitude) do local do treino.

##  Calendário Integrado
Interface para seleção e ajuste da data do treino, permitindo registros retroativos.

##  Histórico de Treinos
Exibe um feed com todos os treinos registrados pelo usuário logado, apresentando imagem, data, localização e descrição da atividade.

---

#  Tecnologias Utilizadas

## Frontend
- React Native com Expo

## Backend e Banco de Dados
- Supabase (PostgreSQL + Autenticação)

## Bibliotecas Nativas
- `expo-camera` → Captura de imagem
- `expo-location` → Coleta de coordenadas GPS
- `@react-native-community/datetimepicker` → Seleção de datas

---

#  Pré-requisitos

Para rodar este projeto localmente, é necessário ter instalado:

- Node.js
- Expo CLI
- Aplicativo **Expo Go** instalado no smartphone para testes físicos

Instalação do Expo CLI:

```bash
npm install -g expo-cli
```

---

#  Como Executar o Projeto

## 1️⃣ Clone este repositório

```bash
git clone https://github.com/SEU_USUARIO/gymtrack-app.git
```

## 2️⃣ Acesse a pasta do projeto

```bash
cd gymtrack-app
```

## 3️⃣ Instale as dependências

```bash
npm install
```

## 4️⃣ Configure as credenciais do Supabase

Crie ou edite o arquivo `supabase.js` na raiz do projeto:

```javascript
import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'SUA_URL_AQUI';
const supabaseAnonKey = 'SUA_CHAVE_AQUI';

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
```

## 5️⃣ Inicie o servidor de desenvolvimento

```bash
npx expo start -c
```

## 6️ Execute no smartphone

Escaneie o QR Code gerado no terminal utilizando o aplicativo **Expo Go**.

---

#  Estrutura do Banco de Dados (Supabase SQL)

Para o funcionamento completo do aplicativo, configure a seguinte tabela e políticas de segurança (RLS) no painel SQL do Supabase:

```sql
create table public.treinos (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  tipo_treino text not null,
  foto_base64 text not null,
  latitude numeric not null,
  longitude numeric not null,
  data_treino date not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.treinos enable row level security;

create policy "Ver proprios treinos"
on public.treinos
for select
using (auth.uid() = user_id);

create policy "Inserir proprios treinos"
on public.treinos
for insert
with check (auth.uid() = user_id);
```

---

#  Estrutura do Projeto

```bash
gymtrack-app/
│
├── assets/
├── components/
├── app/
     ├── index.js
     ├── styles.js
     ├── supabase.js
├── screens/
├── services/
├── supabase.js
├── package.json
└── README.md
```

---

#  Segurança

O projeto utiliza **Row Level Security (RLS)** no Supabase para garantir que cada usuário tenha acesso apenas aos seus próprios registros de treino.

---

#  Recursos Nativos Utilizados

O aplicativo faz integração com recursos nativos do dispositivo móvel:

-  Câmera
-  GPS / Localização
-  Calendário / Seleção de datas

---

#  Contexto Acadêmico

- **Disciplina:** Dispositivos Móveis II
- **Objetivo:** Integrar persistência de dados com recursos de hardware do dispositivo móvel
- **Data de Entrega:** 18/05

---

#  Autor

Desenvolvido por **Lucas Paiolo**.

---

# 📄 Licença

Este projeto foi desenvolvido exclusivamente para fins acadêmicos.
