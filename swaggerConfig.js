import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Gerenciamento de Cursos - Dot Digital Group',
      version: '1.0.0',
      description: 'API documentada com Swagger para gerenciar cursos, turmas e usuários.',
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Servidor de Desenvolvimento',
      },
    ],
    components: {
      schemas: {
        Curso: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'ID único do curso',
            },
            titulo: {
              type: 'string',
              description: 'Título do curso',
            },
            descricao: {
              type: 'string',
              description: 'Descrição detalhada do curso',
            },
            url: {
              type: 'string',
              format: 'uri',
              description: 'URL do material do curso',
            },
          },
        },
        CursoUpdate: {
          type: 'object',
          description: 'Schema para atualização de um curso, incluindo a relação de temas.',
          properties: {
            titulo: {
              type: 'string',
              description: 'Novo título do curso',
            },
            descricao: {
              type: 'string',
              description: 'Nova descrição do curso',
            },
            url: {
              type: 'string',
              format: 'uri',
              description: 'Nova URL do curso',
            },
            temas: {
              type: 'array',
              items: { type: 'string' },
              description: 'Lista completa dos títulos dos temas que o curso deverá ter após a atualização.',
            },
          },
        },
        Turma: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'ID único da turma',
            },
            curso_id: {
                type: 'string',
                format: 'uuid',
            },
            titulo: {
              type: 'string',
            },
            descricao: {
              type: 'string',
            },
            qtd_vagas: {
              type: 'integer',
            },
            status: {
              type: 'string',
              enum: ['disponivel', 'encerrada'],
            },
            data_inicio: {
              type: 'string',
              format: 'date-time',
            },
            data_fim: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        Usuario: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            nome: {
              type: 'string',
            },
            email: {
              type: 'string',
              format: 'email',
            },
          },
        },
        CursoResponse: {
          type: 'object',
          description: 'Schema da resposta ao buscar cursos, incluindo turmas e a relação de temas.',
          properties: {
            curso_id: { type: 'string', format: 'uuid' },
            curso_titulo: { type: 'string' },
            curso_descricao: { type: 'string' },
            curso_url: { type: 'string', format: 'uri' },
            turmas_disponiveis: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                    turma_id: { type: 'string', format: 'uuid' },
                    turma_titulo: { type: 'string' },
                    descricao: { type: 'string' },
                    qtd_vagas: { type: 'integer' },
                    data_inicio: { type: 'string', format: 'date-time' },
                    data_fim: { type: 'string', format: 'date-time' },
                }
              }
            },
            temas: {
              type: 'array',
              items: { type: 'string' },
              description: 'Relação de temas associados ao curso.',
            },
          },
        },
        UsuarioResponse: {
          type: 'object',
          properties: {
            usuario_id: { type: 'string', format: 'uuid' },
            usuario_nome: { type: 'string' },
            usuario_email: { type: 'string', format: 'email' },
            turmas_matriculadas: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  turma_id: { type: 'string' },
                  turma_titulo: { type: 'string' },
                  data_inicio: { type: 'string', format: 'date-time' },
                  data_fim: { type: 'string', format: 'date-time' },
                  curso_id: { type: 'string' },
                  curso_titulo: { type: 'string' },
                }
              }
            }
          }
        },
      },
    },
  },
  // Caminho para os arquivos que contêm as anotações da API
  apis: ['./view/*.js'],
};

const swaggerSpec = swaggerJSDoc(options);

function setupSwagger(app) {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log('Swagger UI disponível em http://localhost:5000/api-docs');
}

export default setupSwagger;