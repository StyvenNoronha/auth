import { Request, Response } from "express";
import { User } from "../model/User";

export const ping = (request: Request, response: Response) => {
  response.json({ servidor: "Funcionando" });
};

export const register = async (request: Request, response: Response) => {
  if (request.body) {
    let { email, password } = request.body;
    let hasUser = await User.findOne({ where: { email } });

    if (!hasUser) {
      let newUser = await User.create({ email, password });
      return response.status(201).json({ id: newUser.id });
    } else {
      return response.json({ error: "Email já existe. Sorry" });
    }
  }

  return response.json({ error: "Email e/ou senha não enviado. Sorry" });
};

export const login = async (request: Request, response: Response) => {
  if (request.body) {
    let email: string = request.body.email;
    let password: string = request.body.password;

    let user = await User.findOne({
      where: { email, password },
    });

    if (user) {
      return response.json({ status: "Bem vindo" });
    }
  }

  response.json({ status: "erro. Senha ou email errados" });
};

export const list = async (request: Request, response: Response) => {
  let users = await User.findAll();

  let list: string[] = [];

  for (let i in users) {
    list.push(users[i].email);
  }
  response.json({ Usuários: list });
};
