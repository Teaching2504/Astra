ENV["BUNDLE_GEMFILE"] ||= File.expand_path("../Gemfile", __dir__)

if Gem.win_platform?
  mysql_dll_dir = ENV.fetch("MYSQL_DLL_DIR", "E:/devlibs/mysql/bin")
  if defined?(RubyInstaller::Runtime) && Dir.exist?(mysql_dll_dir)
    RubyInstaller::Runtime.add_dll_directory(mysql_dll_dir)
  end
end

require "bundler/setup"
require "bootsnap/setup"
