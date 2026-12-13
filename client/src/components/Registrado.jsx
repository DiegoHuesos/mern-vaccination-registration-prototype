import React, { Component } from 'react';

export default class Registrado extends Component {
  render() {
    return (
        <div className="curp-div confirmation-page">
            <div className="curp-container">
                <div className="local-header exitoso">
                    <p className="text-local-header">¡Registro exitoso!</p>
                </div>

                <div className="local-body mensaje-exito">
                    <p>Cuando sea tu turno, recibirás un correo con tu número de
                      folio, hora, fecha y lugar de aplicación de la vacuna.
                      <br/>
                      <br/>
                      Si tienes alguna duda, envía un correo a dudas_vacunas@gob.mx
                      o llama al 55 5464 7890.
                    </p>
                </div>
            </div>
        </div>
    )
  }
}
