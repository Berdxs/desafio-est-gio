/**
 * Erro base da aplicação. Carrega um status HTTP junto da mensagem
 * para que o middleware de erros saiba como respondê-lo.
 */
class ErroApp extends Error{constructor(msg,status=400){super(msg);this.name=this.constructor.name;this.codigoStatus=status;Error.captureStackTrace(this,this.constructor)}}
class ErroValidacao extends ErroApp{constructor(m){super(m,400)}}
class ErroConflito extends ErroApp{constructor(m){super(m,409)}}
class ErroNaoEncontrado extends ErroApp{constructor(m){super(m,404)}}
module.exports={ErroApp,ErroValidacao,ErroConflito,ErroNaoEncontrado};
