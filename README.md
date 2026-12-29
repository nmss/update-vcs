# update-vcs
A script that recursively update any git/svn folder

## compatibility
At least node 8

## Installation
```
npm install -g update-vcs
```

## Usage

Git projects are listed as `path/to/project [branch-name]`. A detached HEAD or
an unavailable branch name leaves the path on its own. SVN listings are unchanged.

### Display help and usage
```
update-vcs --help
```

### update everything inside a folder
```
update-vcs /the/folder/to/update
update-vcs /the/folder/to/update --verbose
```

### update every paths matching inside a folder
```
update-vcs folder match
```
