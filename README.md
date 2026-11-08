# qa-api-collections

## Clone the Repository

` https://github.com/Cleo-Systems/qa-api-collections `

From a Windows command prompt navigate to the root of the repository on your local drive.

It will be something like `C:\Users\%USERNAME%\Documents\qa-api-collections` where `%USERNAME%` is YOUR Windows username, for example `john.smith`

Copy the full path to the clipboard

## Elevate Next Generation (elevate-next-gen)

## Set Up Environment

Using Visual Studio Code or a suitable text editor and open the file `opencollection.yml` located in the `elevate-next-gen` directory

The file will look similar to this:

```opencollection: 1.0.0

info:
  name: elevate-next-gen
config:
  proxy:
    inherit: true
    config:
      protocol: http
      hostname: ""
      port: ""
      auth:
        username: ""
        password: ""
      bypassProxy: ""
bundled: false
extensions:
  bruno:
    ignore:
      - node_modules
      - .git
    presets:
      request:
        type: http
      defaultEnvironment: staging
    scripts:
      additionalContextRoots:
        - C:\Users\jason.ling\Documents\qa-api-collections
```

Change the line within the `extensions.scripts.additionalContextRoots` to the repository path.

## Setup Bruno Environment Variables

Open the collection within Bruno by selecting Open Collection from the startup screen. Then navigate to the repository root directory and just select the `elevate-next-gen` folder and then click open.

Once the collection has been opened select the `environment` option from the top right hand side of the screen (currently reads `No Environment`), select `staging` and then change the variable `COLLECTION-ROOT` to the root directory of the repository, for example `COLLECTION-ROOT C:\Users\%USERNAME%\Documents\qa-api-collections` again where `%USERNAME%` is YOUR Windows username, for example `john.smith`
