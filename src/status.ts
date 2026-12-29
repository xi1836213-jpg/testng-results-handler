import * as core from '@actions/core'
import * as github from '@actions/github'

export enum StatusState {
  ERR = 'error',
  FAIL = 'failure',
  PEND = 'pending',
  GOOD = 'success'
}

type Octokit = ReturnType<typeof github.getOctokit>
export type CommitStatus = NonNullable<Parameters<Octokit['rest']['repos']['createCommitStatus']>[0]>

export async function setStatus(status: CommitStatus): Promise<boolean> {
  return new Promise(resolve => {
    try {
      const myToken: string = core.getInput('token')
      const octokit = github.getOctokit(myToken)
      core.debug(JSON.stringify(status))
      octokit.rest.repos.createCommitStatus(status).then(response => {
        core.debug(`GitHub Commit Status Response State: ${response.data.state}`)
        core.debug(JSON.stringify(response))
        resolve(true)
      })
    } catch (err) {
      core.error(err instanceof Error ? err : String(err))
      resolve(false)
    }
  })
}
