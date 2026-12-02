# Rotina+ — Aplicativo React Native com Firebase

Aplicativo de organização de tarefas desenvolvido com Expo, React Native, React Navigation, Firebase Authentication e Cloud Firestore.

## O que está implementado
- Cadastro com nome, e-mail e senha.
- Login com e-mail e senha.
- Dados do perfil salvos na coleção `usuarios`.
- Lista de tarefas por usuário no Firestore.
- Adicionar, concluir e excluir tarefas.
- Tela de perfil e edição do nome.
- Tela Sobre e opção de sair da conta.

## 1. Requisitos
Instale Node.js (versão LTS) e, se possível, Visual Studio Code.

## 2. Abrir o projeto
Extraia o ZIP. No VS Code, abra a pasta `rotinamais_firebase`.
Abra o terminal dentro dessa pasta e execute:

```bash
npm install
```

## 3. Configurar o Firebase
O arquivo `firebase/firebase.js` já está preenchido com a configuração que aparece no PDF de orientação da atividade.

No Console do Firebase do projeto correspondente:
1. Em Authentication > Sign-in method, habilite **E-mail/senha**.
2. Em Firestore Database, crie o banco de dados.
3. Para testar, configure as regras para que cada usuário só leia e altere seus próprios dados. Uma regra inicial adequada é:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /usuarios/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      match /tarefas/{taskId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

Não deixe o Firestore em modo de teste aberto para publicação. Se a professora disponibilizou outro projeto Firebase para a turma, substitua os valores de `firebaseConfig` pelos dados do seu projeto.

## 4. Executar
No terminal:

```bash
npx expo start
```

Para abrir no navegador:

```bash
npx expo install react-dom react-native-web @expo/metro-runtime
npx expo start --web
```

Para testar no celular, instale o Expo Go e leia o QR Code exibido no terminal/navegador. O computador e o celular devem estar na mesma rede Wi-Fi.

## 5. Estrutura principal

```text
rotinamais_firebase/
├── App.js
├── firebase/
│   └── firebase.js
├── screens/
│   ├── login/Login.js
│   ├── cadastro/Cadastro.js
│   ├── home/Home.js
│   ├── perfil/Perfil.js
│   ├── editar/Editar.js
│   └── sobre/Sobre.js
├── styles.js
├── app.json
└── package.json
```

## Observação
O código está pronto para instalar as dependências e executar, mas a conexão real depende de o projeto Firebase estar ativo, com Authentication e Firestore habilitados e regras configuradas. Não é possível validar o acesso ao projeto da turma sem entrar no Console Firebase.
