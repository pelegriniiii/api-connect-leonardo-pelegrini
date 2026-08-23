\# API Connect - Gerenciamento de Usuários



API REST desenvolvida para realizar o gerenciamento de usuários, permitindo cadastrar, listar, buscar, atualizar e excluir registros.



\## Tecnologias utilizadas



\- Node.js

\- Express

\- JavaScript

\- JSON



\## Como executar



1\. Instale as dependências:



npm install



2\. Inicie o servidor:



node server.js



3\. O servidor estará disponível em:



http://localhost:3000



\## Endpoints



| Método | Endpoint | Função |

|---|---|---|

| GET | /usuarios | Lista todos os usuários |

| GET | /usuarios/:id | Busca um usuário pelo ID |

| POST | /usuarios | Cadastra um novo usuário |

| PUT | /usuarios/:id | Atualiza um usuário |

| DELETE | /usuarios/:id | Exclui um usuário |



\## Exemplo de cadastro



POST /usuarios



JSON:



{

&#x20; "nome": "Carlos",

&#x20; "email": "carlos@email.com"

}



Resposta de sucesso: 201 Created.



\## Códigos de status



\- 200 - Operação realizada com sucesso

\- 201 - Usuário criado com sucesso

\- 204 - Usuário excluído com sucesso

\- 400 - Dados inválidos

\- 404 - Usuário não encontrado

