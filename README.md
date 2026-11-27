# OficinaCheck Vistoria

**Exercício individual • Aluno 18**
Repositório oficial: `mvp-aluno18-oficinacheck` (Público + First Commit)

## 1. Problema real (situação-problema)
Pequenas oficinas mecânicas e lava-rápidos sofrem reclamações por riscos pré-existentes sem registro fotográfico na entrada.

## 2. Hardware nativo (Capacitor)
**Câmera** — `@capacitor/camera`

## 3. Escopo do MVP
- Cadastro e login de técnicos (Supabase Auth, e-mail e senha)
- Listagem dos veículos vistoriados, com busca por placa (**Read**)
- Nova vistoria com foto tirada pela câmera, placa e observações (**Create**)
- Edição das observações de uma vistoria (**Update**)
- Exclusão de vistoria (**Delete**)
- Cada técnico só vê as próprias vistorias (RLS ativado)

## 4. Modelagem mínima Supabase
```sql
create table vistorias_veiculo (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null default auth.uid(),
  placa text not null,
  observacoes text not null,
  foto_base64 text,
  criado_em timestamptz default now()
);
```
O arquivo completo, com as políticas de RLS, está em `supabase/schema.sql`.

## 5. Jornada de telas (protótipo mobile-first)
| Tela | Nome | O que faz |
|------|------|-----------|
| 01 | Login Técnico | Entrar ou criar conta |
| 02 | Veículos no Pátio | Lista, busca, abrir/editar/apagar vistoria |
| 03 | Nova Vistoria Fotográfica | Câmera nativa + placa + observações |

```
[Login Técnico] --entrar--> [Veículos no Pátio] --+ Nova vistoria--> [Nova Vistoria Fotográfica]
                                   ^                                          |
                                   +-------------------salvar-----------------+
```

## Stack
React + Vite + Tailwind CSS + Capacitor + `@supabase/supabase-js`

## Como rodar

### 1. Supabase
1. Crie um projeto em https://supabase.com
2. Abra **SQL Editor**, cole o conteúdo de `supabase/schema.sql` e clique em **Run**
3. Em **Project Settings > API**, copie a *Project URL* e a chave *anon public*
4. (Opcional, para testar rápido) Em **Authentication > Providers > Email**, desative “Confirm email”

### 2. App
```bash
npm install
cp .env.example .env     # preencha com a URL e a chave anon
npm run dev              # abre em http://localhost:5173
```

### 3. Celular (Android)
```bash
npm run build
npx cap add android
npx cap sync
npx cap open android     # abre no Android Studio
```
Em `android/app/src/main/AndroidManifest.xml`, confirme as permissões:
```xml
<uses-permission android:name="android.permission.CAMERA" />
```

## Git
```bash
git init
git add .
git commit -m "first commit: projeto base OficinaCheck"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/mvp-aluno18-oficinacheck.git
git push -u origin main
```
