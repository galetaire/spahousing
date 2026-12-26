# Description

The market monitored on [spainhousing.eu](https://spainhousing.eu) is the Spanish real estate market 🏠. The whole project can be forked and is under the CC BY-SA 4.0. The author supports open knowledge and only requires attribution and sharing adaptations under the same license.

# About the database

The database is hardcoded, since it relies on many dispersed sources, some have APIs, but most not. And even so I try to be cautious and avoid mistakes, errors can occur, so I encourage the review and verification of the database. If encountered any, the creation of ``Issues`` and ``Pull requests`` for the database are welcome, you can also reach me through various channels.

The database can be found in [spahousing/public/docs/](https://github.com/galetaire/spahousing/tree/main/public/docs), presented in two different file formats.
  - [spain_stats_ods.ods](https://github.com/galetaire/spahousing/blob/main/public/docs/spain_stats_ods.ods): full spreadsheet, yearly and quarterly
  - [spain_stats_csv.csv](https://github.com/galetaire/spahousing/blob/main/public/docs/spain_stats_csv.csv): yearly data
  - [spain_stats_quarterly.csv](https://github.com/galetaire/spahousing/blob/main/public/docs/spain_stats_quarterly.csv): quarterly data

Full review and modification is better to be done in ``.ods``, since some indicators are originated from other internal indicators, and the formulas can only be seen and edited in the mentioned format. Also, some simple formulas might be calculated on the fly at the chart code level, example:

```
const rangeOne = employed100.map(function(d) {return d.Employed_constr / d.Total_population * 100}).slice(rangeStart, rangeEnd);
```

Sources, formulas and variable names can be consulted at the metadata files.

- [metadata.json](https://github.com/galetaire/spahousing/raw/main/public/docs/metadata.json): yearly data
- [metadata_quarterly.json](https://github.com/galetaire/spahousing/raw/main/public/docs/metadata_quarterly.json): quarterly data

# Guidance for AI agents

- **Start with** [metadata.json](https://github.com/galetaire/spahousing/raw/main/public/docs/metadata.json): it describes each variable, its source or formula, and how it was collected and adjusted.
- **Then check the values** in [spain_stats_csv.csv](https://github.com/galetaire/spahousing/raw/main/public/docs/spain_stats_csv.csv), which uses the same variable names.
- **For quarterly data**, do the same with [metadata_quarterly.json](https://github.com/galetaire/spahousing/raw/main/public/docs/metadata_quarterly.json) and [spain_stats_quarterly.csv](https://github.com/galetaire/spahousing/raw/main/public/docs/spain_stats_quarterly.csv).
- **Keep in mind** that some figures are estimates or projections, especially for the current year. The notes for each variable say which. ``null`` means that no value is available, not zero.
- **If you propose changes**, keep the ``.ods`` and ``.csv`` files in line with each other, and update the page text in English, Spanish (``es/``) and Catalan (``ca/``).
- **Found an error?** Please [open an issue](https://github.com/galetaire/spahousing/issues).

There is also a summary for AI agents at [llms.txt](https://spainhousing.eu/llms.txt).

# About the data visualizations

All charts are done with the JavaScript library chart.js, and the barometer gauge has been built with d3.js. All scripts are available at:

- [spahousing/data/](https://github.com/galetaire/spahousing/tree/main/data)

If you are creating data visualizations with ``D3js`` or ``chartjs`` you can import the database ``.csv`` file from the repository using the import option from the ``D3js`` library, like this:

```
d3.csv('https://raw.githubusercontent.com/galetaire/spahousing/main/public/docs/spain_stats_csv.csv')
  .then(makeChart);
```

# Contact

You can reach me through email at <spainhousing@yeilmail.com>.

# License

All the self-made content is released under the terms of the _Creative Commons Attribution-ShareAlike 4.0 International Public License_. Consider that there is a lot of public domain data, and you do not have to comply with the license for elements of the material in the public domain.

Shield: [![CC BY-SA 4.0][cc-by-sa-shield]][cc-by-sa]

This work is licensed under a
[Creative Commons Attribution-ShareAlike 4.0 International License][cc-by-sa].

[![CC BY-SA 4.0][cc-by-sa-image]][cc-by-sa]

[cc-by-sa]: http://creativecommons.org/licenses/by-sa/4.0/
[cc-by-sa-image]: https://licensebuttons.net/l/by-sa/4.0/88x31.png
[cc-by-sa-shield]: https://img.shields.io/badge/License-CC%20BY--SA%204.0-lightgrey.svg
