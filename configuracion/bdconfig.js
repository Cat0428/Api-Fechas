module.exports = {
    SERVIDOR: process.env.DB_HOST || 'localhost',
    PUERTO: process.env.DB_HOST || '27017',
    BASEDATOS: process.env.DB_USER || 'festivos',
    USUARIO: process.env.DB_USER || '',
    CLAVE: process.env.DB_PASSWORD || '',

    get url(){
        const auth = this.USUARIO && this.CLAVE ? `${this.USUARIO}: ${this.CLAVE}@}`: '';
        return `mongodb://${auth}${this.SERVIDOR}:${this.PUERTO}`;
    }

}