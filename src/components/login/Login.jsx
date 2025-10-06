import React, { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import "./login.css";

import BackgroundImage from "../../assets/images/background.png";
import Logo from "../../assets/images/Logotipo-MicroFinix.png";

import { loginRequest } from "../../api/auth";

const Login = () => {
  const [inputUsername, setInputUsername] = useState("");
  const [inputPassword, setInputPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const [msg, setMsg] = useState(null);   // {type:'success'|'danger'|'warning', text:string}
  const [loading, setLoading] = useState(false);

  const storage = remember ? localStorage : sessionStorage;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMsg(null);
    setLoading(true);

    try {
      const data = await loginRequest({
        userId: inputUsername.trim(),
        password: inputPassword
      });

      // Puedes devolver desde el backend: { ok:true, userId, name, roles, token }
      // Guarda token/usuario según preferencia:
      if (data.token) storage.setItem("auth.token", data.token);
      storage.setItem("auth.userId", data.userId ?? inputUsername);
      if (data.name) storage.setItem("auth.name", data.name);

      // Mensaje de encontrado/_userid OK
      setMsg({ type: "success", text: `Usuario encontrado: ${data.userId ?? inputUsername}` });

      // Redirige a tu dashboard si aplica:
      // window.location.href = "/dashboard";
    } catch (err) {
      // Mensaje explícito cuando no se encuentra o password incorrecto
      setMsg({ type: "danger", text: err.message || "Usuario o contraseña inválidos." });
    } finally {
      setLoading(false);
    }
  };

  const handlePassword = () => {
    // TODO: Navegar a /forgot-password, abrir modal, etc.
    setMsg({ type: "warning", text: "Función de recuperación próximamente." });
  };

  return (
    <div
      className="sign-in__wrapper"
      style={{ backgroundImage: `url(${BackgroundImage})` }}
    >
      <div className="sign-in__backdrop"></div>

      <Form className="shadow p-4 bg-white rounded" onSubmit={handleSubmit}>
        <img className="img-thumbnail mx-auto d-block mb-2" src={Logo} alt="logo" />
        <div className="h4 mb-2 text-center">Sign In</div>

        {msg && (
          <Alert
            className="mb-2"
            variant={msg.type}
            onClose={() => setMsg(null)}
            dismissible
          >
            {msg.text}
          </Alert>
        )}

        <Form.Group className="mb-2" controlId="username">
          <Form.Label>Usuario</Form.Label>
          <Form.Control
            type="text"
            value={inputUsername}
            placeholder="tu.usuario"
            onChange={(e) => setInputUsername(e.target.value)}
            required
            autoFocus
          />
        </Form.Group>

        <Form.Group className="mb-2" controlId="password">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            type="password"
            value={inputPassword}
            placeholder="********"
            onChange={(e) => setInputPassword(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="remember">
          <Form.Check
            type="checkbox"
            label="Recordarme"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
        </Form.Group>

        <Button className="w-100" variant="primary" type="submit" disabled={loading}>
          {loading ? "Verificando..." : "Entrar"}
        </Button>

        <div className="d-grid justify-content-end">
          <Button className="text-muted px-0" variant="link" onClick={handlePassword}>
            ¿Olvidaste tu contraseña?
          </Button>
        </div>
      </Form>

      <div className="w-100 mb-2 position-absolute bottom-0 start-50 translate-middle-x text-white text-center">
        Jonathan Francisco | &copy;2025
      </div>
    </div>
  );
};

export default Login;
