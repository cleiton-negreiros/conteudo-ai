@echo off
echo ====================================
echo  Conteudo.AI - Setup do Projeto
echo ====================================
echo.

echo 1. Instalando dependencias...
call npm install

echo.
echo 2. Gerando Prisma Client...
call npx prisma generate

echo.
echo 3. Criando banco de dados (Supabase)...
echo.
echo ATENCAO: Crie um projeto gratuito em https://supabase.com
echo Copie a DATABASE_URL do Supabase e cole no .env.local
echo.
echo Exemplo:
echo DATABASE_URL="postgresql://postgres:[senha]@[host]:5432/postgres"
echo.

echo 4. Configuracoes necessarias no .env.local:
echo   - GEMINI_API_KEY: https://aistudio.google.com/apikey
echo   - AUTH_SECRET: gere com "npx auth secret"
echo   - YouTube API: https://console.cloud.google.com
echo   - HuggingFace: https://huggingface.co/settings/tokens
echo.

echo Projeto configurado!
echo Execute "npm run dev" para iniciar
pause
