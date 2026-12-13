export default function Datos({ history }) {
  function handleSubmit(event) {
    event.preventDefault();
    history.push("/registrado");
  }

    return (
        <div className="curp-div">
            <div className="curp-container div-container ">
                <div className="local-header">
                    <p className="text-local-header">Continúa con tu registro</p>
                </div>

                <div className="local-body body-datos">
                    <form className="curp-form" onSubmit={handleSubmit}>
                        <div className="form-group row">
                          <div className="column">
                            <input  type="text" placeholder="Nombre(s)"
                                required
                                className="form-control"
                            />
                            <br/>
                            <input  type="text" placeholder="Apellido paterno"
                                required
                                className="form-control"
                            />
                            <br/>
                              <input  type="text" placeholder="Apellido Materno"
                                  required
                                  className="form-control"
                              />
                              <br/>
                          </div>
                          <div className="column">
                            <input  type="email" placeholder="Correo electrónico"
                                required
                                className="form-control"
                            />
                            <br/>
                            <input  type="text" placeholder="Estado de residencia"
                                required
                                className="form-control"
                            />
                            <br/>
                            <input  type="text" placeholder="Alcaldía de residencia"
                                required
                                className="form-control"
                            />
                            <br/>
                            </div>
                        </div>
                        <div className="form-group">
                            <input type="submit" value="Registrar" className="btn btn-primary"/>
                        </div>
                    </form>
                </div>
            </div>
        </div>
  );
}