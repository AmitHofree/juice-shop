import vm from 'vm'
import { type Request, type Response } from 'express'

module.exports = function dynamicEval () {
  return (req: Request, res: Response) => {
    const expression = req.body.expression

    try {
      const sandbox = { result: null }
      vm.createContext(sandbox)
      vm.runInContext(`result = ${expression}`, sandbox, { timeout: 1000 })

      res.json({ result: sandbox.result })
    } catch (err) {
      res.status(400).json({ error: 'Evaluation failed' })
    }
  }
}
